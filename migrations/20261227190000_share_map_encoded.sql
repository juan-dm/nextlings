-- The map now arrives in base64. Amplify's firewall refuses plain text that looks like an attack, such as "../" or "127.0.0.1", and maps of software are full of that.
-- What is checked and stored is still the plain text. Replaces the function of the same name; its grants stay.
create or replace function public.share_map(map_body text, delete_key text) returns uuid
language plpgsql volatile security definer set search_path = '' as $$
declare
  plain text;
  doc jsonb;
  made uuid;
begin
  if map_body is null or octet_length(map_body) > 160004 then raise exception 'too_big'; end if;
  if delete_key is null or delete_key !~ '^[0-9a-f]{32}$' then raise exception 'bad_key'; end if;
  begin
    plain := convert_from(decode(map_body, 'base64'), 'UTF8');
    doc := plain::jsonb;
  exception when others then
    raise exception 'bad_map';
  end;
  if octet_length(plain) > 120000 then raise exception 'too_big'; end if;
  if jsonb_typeof(doc) is distinct from 'object' or doc -> 'v' is distinct from '1'::jsonb
     or jsonb_typeof(doc -> 'maps') is distinct from 'array' then raise exception 'bad_map'; end if;
  if jsonb_array_length(doc -> 'maps') not between 1 and 12 then raise exception 'bad_map'; end if;
  -- one at a time, so the limits below cannot be passed by asking many times at once
  perform pg_advisory_xact_lock(7236001);
  delete from public.shared_maps where expires_at < now();
  if (select count(*) from public.shared_maps where created_at > now() - interval '1 hour') >= 100
     or (select count(*) from public.shared_maps) >= 2000 then raise exception 'busy'; end if;
  insert into public.shared_maps (body, key_hash)
  values (plain, sha256(convert_to(delete_key, 'UTF8'))) returning id into made;
  return made;
end $$;
