-- Maps that somebody chose to share. Nobody can read, list or change the table itself: only the three functions below can, one map at a time.
create table public.shared_maps (
  id uuid primary key default gen_random_uuid(),
  body text not null,
  key_hash bytea not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '90 days'
);
create index shared_maps_created_at_idx on public.shared_maps (created_at);
create index shared_maps_expires_at_idx on public.shared_maps (expires_at);
alter table public.shared_maps enable row level security;
revoke all on table public.shared_maps from public, anon, authenticated;

-- Saves a map and gives back its id, which is the link. The caller keeps the key; only its hash is stored.
create function public.share_map(map_body text, delete_key text) returns uuid
language plpgsql volatile security definer set search_path = '' as $$
declare
  doc jsonb;
  made uuid;
begin
  if map_body is null or octet_length(map_body) > 120000 then raise exception 'too_big'; end if;
  if delete_key is null or delete_key !~ '^[0-9a-f]{32}$' then raise exception 'bad_key'; end if;
  begin
    doc := map_body::jsonb;
  exception when others then
    raise exception 'bad_map';
  end;
  if jsonb_typeof(doc) is distinct from 'object' or doc -> 'v' is distinct from '1'::jsonb
     or jsonb_typeof(doc -> 'maps') is distinct from 'array' then raise exception 'bad_map'; end if;
  if jsonb_array_length(doc -> 'maps') not between 1 and 12 then raise exception 'bad_map'; end if;
  -- one at a time, so the limits below cannot be passed by asking many times at once
  perform pg_advisory_xact_lock(7236001);
  delete from public.shared_maps where expires_at < now();
  if (select count(*) from public.shared_maps where created_at > now() - interval '1 hour') >= 100
     or (select count(*) from public.shared_maps) >= 2000 then raise exception 'busy'; end if;
  insert into public.shared_maps (body, key_hash)
  values (map_body, sha256(convert_to(delete_key, 'UTF8'))) returning id into made;
  return made;
end $$;

-- One map, for whoever has its link.
create function public.shared_map(map_id uuid) returns table (body text, created_at timestamptz, expires_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select m.body, m.created_at, m.expires_at from public.shared_maps m where m.id = map_id and m.expires_at > now()
$$;

-- Takes a map offline. Only with the key that the browser of its owner kept.
create function public.unshare_map(map_id uuid, delete_key text) returns boolean
language plpgsql volatile security definer set search_path = '' as $$
begin
  delete from public.shared_maps m where m.id = map_id and m.key_hash = sha256(convert_to(delete_key, 'UTF8'));
  return found;
end $$;

revoke execute on function public.share_map(text, text), public.shared_map(uuid), public.unshare_map(uuid, text) from public, anon, authenticated;
grant execute on function public.share_map(text, text), public.shared_map(uuid), public.unshare_map(uuid, text) to anon, authenticated;
