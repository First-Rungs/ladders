-- What the server may ask the private database to do (db/accounts.sql; api/_accounts-db.js calls these by name). Each one is
-- a single transaction, so that two people at once never overwrite each other. Draft: nothing has been created.
-- Run after db/accounts.sql. Apache-2.0.

-- Sign-ins that wait for their email to be used. A link works for seven days and a code for fifteen minutes, five tries.
create table signins (
  id text primary key,                         -- j_xxxxxxxx, random
  email text not null,
  profile jsonb not null,
  code_hash text not null,                     -- keyed with the server's secret; the code itself is never kept
  tries integer not null default 0,
  created_at timestamptz not null default now()
);
alter table signins enable row level security;
-- Addresses whose credit was withdrawn, as keyed hashes, so that closing an account does not clear the slate.
create table revoked_emails (email_key text primary key);
alter table revoked_emails enable row level security;

create function person_json(p people) returns jsonb language sql stable set search_path = public as $$
  select jsonb_build_object('id', p.id, 'name', p.name, 'email', p.email, 'credit', p.credit, 'revoked', p.revoked, 'lead', p.is_lead, 'since', p.created_on,
    'maintainer_of', coalesce((select jsonb_agg(m.ladder order by m.ladder) from maintainers m where m.person = p.id), '[]'),
    'portal', jsonb_build_object('fields', to_jsonb(p.fields), 'expertise', p.expertise, 'evidence', p.evidence, 'interests', p.interests, 'agreed_on', p.agreed_on,
      'verified_fields', coalesce((select jsonb_agg(v.field order by v.field) from (select distinct on (field) field, verified from verifications where person = p.id order by field, id desc) v where v.verified), '[]')));
$$;
create function person_get(p_id text) returns jsonb language sql stable set search_path = public as $$ select person_json(p) from people p where p.id = p_id; $$;

-- ---------- signing in ----------
create function signin_start(p_id text, p_email text, p_email_key text, p_profile jsonb, p_code_hash text, p_per_day integer) returns boolean language plpgsql set search_path = public as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(p_email, 0));
  delete from signins where created_at < now() - interval '7 days';
  if exists (select 1 from revoked_emails where email_key = p_email_key) then return false; end if;
  if (select count(*) from signins where email = p_email and created_at > now() - interval '1 day') >= p_per_day then return false; end if;
  insert into signins (id, email, profile, code_hash) values (p_id, p_email, p_profile, p_code_hash);
  return true;
end $$;

-- By link, p_code_hash is null: the server has already checked the link's own signature. The server has also been told that
-- the person is 18 or older. Someone already here is only signed in: a link that anyone could have asked for rewrites nothing.
create function signin_finish(p_id text, p_code_hash text, p_new_person text) returns jsonb language plpgsql set search_path = public as $$
declare w signins; p people;
begin
  select * into w from signins where id = p_id for update;
  if not found or w.created_at < now() - interval '7 days' or w.tries < 0 then return '{"error":"gone"}'; end if;
  if p_code_hash is not null then
    if w.created_at < now() - interval '15 minutes' or w.tries >= 5 then return '{"error":"gone"}'; end if;
    if w.code_hash <> p_code_hash then update signins set tries = tries + 1 where id = p_id; return '{"error":"code"}'; end if;
  end if;
  update signins set tries = -1, profile = '{}' where id = p_id; -- used once; the row still counts toward the day's limit
  perform pg_advisory_xact_lock(hashtextextended(w.email, 0));
  select * into p from people where email = w.email;
  if found and p.revoked then return '{"error":"gone"}'; end if;
  if not found then
    insert into people (id, email, name, credit, adult_confirmed_on, agreed_on, fields, expertise, evidence, interests)
    values (p_new_person, w.email, w.profile->>'name', coalesce((w.profile->>'credit')::boolean, false), (now() at time zone 'utc')::date,
      case when (w.profile->>'agreed')::boolean then (now() at time zone 'utc')::date end,
      array(select jsonb_array_elements_text(coalesce(w.profile->'fields', '[]'))), coalesce(w.profile->>'expertise', ''), coalesce(w.profile->>'evidence', ''), coalesce(w.profile->>'interests', ''))
    returning * into p;
  end if;
  return jsonb_build_object('person', person_json(p));
end $$;

-- Only what a person may change about themselves. It never touches standing.
create function profile_save(p_id text, p_profile jsonb) returns jsonb language plpgsql set search_path = public as $$
declare p people;
begin
  update people set name = p_profile->>'name', credit = coalesce((p_profile->>'credit')::boolean, false), expertise = coalesce(p_profile->>'expertise', ''), evidence = coalesce(p_profile->>'evidence', ''),
    interests = coalesce(p_profile->>'interests', ''), fields = array(select jsonb_array_elements_text(p_profile->'fields')), agreed_on = coalesce(agreed_on, (now() at time zone 'utc')::date)
  where id = p_id and not revoked returning * into p;
  return case when found then person_json(p) end;
end $$;

-- Closing an account deletes the person, their keys and their verifications. p_keep_receipts decides the rest: true keeps
-- the day and the fingerprint without a name; false deletes the receipts too. (to rule)
create function account_close(p_id text, p_keep_receipts boolean, p_email_key text) returns boolean language plpgsql set search_path = public as $$
declare p people;
begin
  select * into p from people where id = p_id for update;
  if not found then return false; end if;
  if p.revoked then insert into revoked_emails values (p_email_key) on conflict do nothing; end if;
  if not p_keep_receipts then delete from receipts where person = p_id; end if;
  delete from signins where email = p.email;
  delete from people where id = p_id;
  return true;
end $$;

-- ---------- receipts ----------
-- The server has already checked the claim's signature, which proves that the phone holds the key. A new phone's key joins
-- the account with its first claim. A key that belongs to another account is refused.
create function receipt_add(p_id text, p_key text, p_fingerprint text, p_per_day integer) returns jsonb language plpgsql set search_path = public as $$
declare r receipts; today date := (now() at time zone 'utc')::date;
begin
  perform 1 from people where id = p_id and not revoked for update;
  if not found then return '{"error":"no-account"}'; end if;
  insert into mentor_keys values (p_key, p_id) on conflict do nothing;
  if not exists (select 1 from mentor_keys where public_key = p_key and person = p_id) then return '{"error":"key"}'; end if;
  select * into r from receipts where fingerprint = p_fingerprint;
  if not found then
    if (select count(*) from receipts where person = p_id and signed_on = today) >= p_per_day then return '{"error":"too-many"}'; end if;
    insert into receipts (fingerprint, person, signed_on) values (p_fingerprint, p_id, today) on conflict do nothing;
    select * into r from receipts where fingerprint = p_fingerprint;
  end if;
  if r.person is distinct from p_id then return '{"error":"taken"}'; end if;
  return jsonb_build_object('on', r.signed_on);
end $$;
create function receipts_of(p_id text) returns jsonb language sql stable set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object('fingerprint', fingerprint, 'on', signed_on, 'withdrawn_on', withdrawn_on)) order by signed_on desc, fingerprint), '[]') from receipts where person = p_id;
$$;
create function receipt_withdraw(p_id text, p_fingerprint text) returns boolean language plpgsql set search_path = public as $$
begin
  update receipts set withdrawn_on = coalesce(withdrawn_on, (now() at time zone 'utc')::date) where fingerprint = p_fingerprint and person = p_id;
  return found;
end $$;
create function receipt_look(p_fingerprint text) returns jsonb language sql stable set search_path = public as $$
  select coalesce((select jsonb_strip_nulls(jsonb_build_object('state', case when r.withdrawn_on is null then 'signed' else 'withdrawn' end, 'on', r.signed_on, 'withdrawn_on', r.withdrawn_on))
    || jsonb_build_object('mentor', p.name) from receipts r left join people p on p.id = r.person where r.fingerprint = p_fingerprint), '{"state":"none"}');
$$;

-- ---------- verified standing: the Lead Maintainer only, which the server checks first ----------
create function people_waiting() returns jsonb language sql stable set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name, 'field', f.field, 'expertise', p.expertise, 'evidence', p.evidence, 'interests', p.interests, 'since', p.agreed_on) order by p.agreed_on, p.id, f.field), '[]')
  from people p cross join lateral unnest(p.fields) f(field)
  where not p.revoked and p.agreed_on is not null and not exists (select 1 from verifications v where v.person = p.id and v.field = f.field);
$$;
create function person_verify(p_id text, p_field text, p_verified boolean, p_by text) returns text language plpgsql set search_path = public as $$
declare p people;
begin
  if p_id = p_by then return 'self'; end if;
  select * into p from people where id = p_id and not revoked and agreed_on is not null;
  if not found then return 'no-person'; end if;
  if p_verified and not p_field = any (p.fields) then return 'field'; end if;
  insert into verifications (person, field, verified, decided_by) values (p_id, p_field, p_verified, p_by);
  return 'ok';
end $$;

-- ---------- who may call them: the server's own role, and nobody else ----------
revoke all on all tables in schema public from public;
revoke execute on all functions in schema public from public;
do $$ declare r text; begin
  foreach r in array array['anon', 'authenticated'] loop
    if exists (select 1 from pg_roles where rolname = r) then execute format('revoke all on all tables in schema public from %1$I; revoke execute on all functions in schema public from %1$I', r); end if;
  end loop;
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant usage on schema public to service_role;
    grant select, insert, update, delete on all tables in schema public to service_role;
    grant usage on all sequences in schema public to service_role;
    grant execute on all functions in schema public to service_role;
  end if;
end $$;
