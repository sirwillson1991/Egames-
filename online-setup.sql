-- E Games online storage. Run once in Supabase (SQL Editor). Safe to run again.
-- Replace PUT-THE-FAMILY-CODE-HERE first. The real code is never stored in this repository.
-- Nothing can be read or changed without the family code: the tables are closed, and only the three functions at the bottom are open.
create table if not exists public.eg_family(id int primary key check (id = 1), code_hash text not null);
create table if not exists public.eg_docs(path text primary key, data jsonb not null, ver int not null default 1, updated timestamptz not null default now());
-- yesterday's copies, kept two weeks, in case a save is ever lost
create table if not exists public.eg_old(path text, day date, data jsonb not null, primary key (path, day));
alter table public.eg_family enable row level security;
alter table public.eg_docs enable row level security;
alter table public.eg_old enable row level security;
revoke all on public.eg_family, public.eg_docs, public.eg_old from public, anon, authenticated;

insert into public.eg_family values (1, encode(sha256(convert_to('PUT-THE-FAMILY-CODE-HERE', 'UTF8')), 'hex'))
  on conflict (id) do update set code_hash = excluded.code_hash;

create or replace function public.eg_check(p_code text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_code is null or not exists (select 1 from public.eg_family f where f.code_hash = encode(sha256(convert_to(p_code, 'UTF8')), 'hex')) then
    raise exception 'wrong family code' using errcode = '42501';
  end if;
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
declare o public.eg_docs; today date := (now() at time zone 'America/Chicago')::date;
begin
  perform public.eg_check(p_code);
  if p_path !~ '^(players/(e|nate)|(saves|shares)/(e|nate)_[a-z0-9-]{1,40})$' then raise exception 'bad path'; end if;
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

revoke all on function public.eg_check(text), public.eg_get(text, text, int), public.eg_list(text, text), public.eg_set(text, text, jsonb, int) from public, anon, authenticated;
grant execute on function public.eg_get(text, text, int), public.eg_list(text, text), public.eg_set(text, text, jsonb, int) to anon, authenticated;
notify pgrst, 'reload schema';
