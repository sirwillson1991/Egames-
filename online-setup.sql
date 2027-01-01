-- E Games online storage. Run once in Supabase (SQL Editor). Safe to run again.
-- Replace the four PUT-... values first. The real ones are never stored in this repository.
-- Each player types a short password once per phone. The server checks it, limits wrong tries, and hands that phone the player's long code.
-- The tables are closed. Only the four functions granted at the bottom can be used, and a player's code can only change that player's own things.
create table if not exists public.eg_people(who text primary key check (who in ('e', 'nate')), password text not null unique, code text not null unique);
create table if not exists public.eg_docs(path text primary key, data jsonb not null, ver int not null default 1, updated timestamptz not null default now());
-- each day's first copy, kept two weeks, in case a save is ever lost
create table if not exists public.eg_old(path text, day date, data jsonb not null, primary key (path, day));
-- wrong passwords, so guessing can be stopped
create table if not exists public.eg_tries(at timestamptz not null default now(), who text not null);
alter table public.eg_people enable row level security;
alter table public.eg_docs enable row level security;
alter table public.eg_old enable row level security;
alter table public.eg_tries enable row level security;
revoke all on public.eg_people, public.eg_docs, public.eg_old, public.eg_tries from public, anon, authenticated;

insert into public.eg_people values ('e', 'PUT-E-PASSWORD', 'PUT-E-CODE'), ('nate', 'PUT-NATE-PASSWORD', 'PUT-NATE-CODE')
  on conflict (who) do update set password = excluded.password, code = excluded.code;

-- The visitor pass. 8 wrong tries an hour from one place, 40 a day from everywhere, then it stops answering. Phones that are already in are not affected.
create or replace function public.eg_pass(p_password text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare h json := nullif(current_setting('request.headers', true), '')::json; ip text := coalesce(h->>'cf-connecting-ip', h->>'x-forwarded-for', '?'); f public.eg_people;
begin
  perform pg_advisory_xact_lock(hashtext('eg_pass'));
  delete from public.eg_tries t where t.at < now() - interval '1 day';
  if (select count(*) from public.eg_tries t where t.who = ip and t.at > now() - interval '1 hour') >= 8 or (select count(*) from public.eg_tries) >= 40 then
    return jsonb_build_object('wait', true);
  end if;
  select * into f from public.eg_people x where x.password = p_password;
  if f.who is null then insert into public.eg_tries(who) values (left(ip, 60)); return jsonb_build_object('wrong', true); end if;
  return jsonb_build_object('code', f.code, 'who', f.who);
end $$;

-- whose code is this? stops here if it is nobody's
create or replace function public.eg_check(p_code text) returns text
language plpgsql security definer set search_path = '' as $$
declare w text;
begin
  select x.who into w from public.eg_people x where x.code = p_code;
  if w is null then raise exception 'not a player' using errcode = '42501'; end if;
  return w;
end $$;

create or replace function public.eg_get(p_code text, p_path text, p_have int default 0) returns table(path text, data jsonb, ver int)
language plpgsql security definer set search_path = '' as $$
begin
  perform public.eg_check(p_code);
  -- data is left out when the phone already holds this version
  return query select d.path, case when d.ver = p_have then null else d.data end, d.ver from public.eg_docs d where d.path = p_path;
end $$;

create or replace function public.eg_list(p_code text, p_folder text) returns table(path text, data jsonb, ver int)
language plpgsql security definer set search_path = '' as $$
begin
  perform public.eg_check(p_code);
  return query select d.path, d.data, d.ver from public.eg_docs d where starts_with(d.path, p_folder || '/');
end $$;

-- p_ver: the version this change was based on (0 = did not exist), or null to replace whatever is there.
-- Returns the new version, or -1 if someone else changed it first (read again and retry).
create or replace function public.eg_set(p_code text, p_path text, p_data jsonb, p_ver int default null) returns int
language plpgsql security definer set search_path = '' as $$
declare w text := public.eg_check(p_code); o public.eg_docs; today date := (now() at time zone 'America/Chicago')::date;
begin
  if p_path <> 'players/' || w and p_path !~ ('^(saves|shares)/' || w || '_[a-z0-9-]{1,40}$') then raise exception 'not yours'; end if;
  if p_data is null or octet_length(p_data::text) > 4000000 then raise exception 'too big'; end if;
  perform pg_advisory_xact_lock(hashtext(p_path));
  select * into o from public.eg_docs d where d.path = p_path;
  if p_ver is not null and coalesce(o.ver, 0) <> p_ver then return -1; end if;
  if o.path is null then
    if (select count(*) from public.eg_docs) >= 200 then raise exception 'full'; end if;
    insert into public.eg_docs(path, data) values (p_path, p_data);
    return 1;
  end if;
  insert into public.eg_old values (p_path, today, o.data) on conflict do nothing;
  delete from public.eg_old x where x.path = p_path and x.day < today - 14;
  update public.eg_docs d set data = p_data, ver = o.ver + 1, updated = now() where d.path = p_path;
  return o.ver + 1;
end $$;

revoke all on function public.eg_pass(text), public.eg_check(text), public.eg_get(text, text, int), public.eg_list(text, text), public.eg_set(text, text, jsonb, int) from public, anon, authenticated;
grant execute on function public.eg_pass(text), public.eg_get(text, text, int), public.eg_list(text, text), public.eg_set(text, text, jsonb, int) to anon, authenticated;
notify pgrst, 'reload schema';
