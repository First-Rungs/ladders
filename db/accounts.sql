-- The private database for accounts and receipts (ruled 28 Dec 2026; docs/PEOPLE.md, "Where the data lives";
-- docs/MENTOR-CHECKS.md section 19). Draft: no database exists yet, and no code reads this file. Postgres 15 or later.
-- Nothing here may hold anything about a learner or about what a check said. Apache-2.0.

create table people (
  id text primary key,                         -- p_xxxxxxxx, random
  email text not null unique check (email = lower(email)), -- private
  name text not null default '',
  credit boolean not null default false,
  revoked boolean not null default false,      -- credit withdrawn for breaking the rules
  adult_confirmed_on date not null,            -- 18 or older, confirmed when the email link was used
  agreed_on date,                              -- the three rules of Improve
  fields text[] not null default '{}' check (cardinality(fields) <= 3),
  expertise text not null default '',
  evidence text not null default '',           -- a public link that shows their work; private
  interests text not null default '',
  is_lead boolean not null default false,      -- set by hand, never by the app
  created_on date not null default (now() at time zone 'utc')::date
);

-- The public half of the key on each of a mentor's phones. The private half never leaves the phone.
create table mentor_keys (
  public_key text primary key,
  person text not null references people(id) on delete cascade
);

-- One row for each signed check. These four columns are all that First Rungs may keep. No time of day, no ladder, no app.
create table receipts (
  fingerprint text primary key check (fingerprint ~ '^sha256:[0-9a-f]{64}$'),
  person text references people(id) on delete set null, -- empty once the mentor has closed their account
  signed_on date not null default (now() at time zone 'utc')::date,
  withdrawn_on date check (withdrawn_on >= signed_on)
);
create index receipts_person on receipts (person);

create table maintainers (
  ladder text not null,
  person text not null references people(id) on delete cascade,
  primary key (ladder, person)
);

-- Every decision about who is verified in a field is kept. The newest one counts. Nobody verifies themselves.
create table verifications (
  id bigint generated always as identity primary key,
  person text not null references people(id) on delete cascade,
  field text not null,
  verified boolean not null,
  decided_by text references people(id) on delete set null,
  decided_at timestamptz not null default now(),
  check (person is distinct from decided_by)
);

create table suggestions (
  id text primary key,
  person text references people(id) on delete set null,
  kind text not null check (kind in ('can-do', 'way', 'credential', 'routine')),
  ladder text not null,
  card text not null,                          -- the can-do, activity, credential or routine it is about
  card_version text not null,
  verdict text not null check (verdict in ('change', 'move', 'remove', 'add')),
  body jsonb not null,                         -- the words before and after, or the new item
  reason text not null default '' check (length(reason) <= 2000),
  state text not null default 'open' check (state in ('open', 'passed', 'accepted', 'declined', 'merged')),
  decided_by text references people(id) on delete set null,
  reply text not null default '',
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  check (state <> 'declined' or reply <> '')
);
create index suggestions_ladder on suggestions (ladder, state);

-- Form contributions, as they are kept today (docs/PEOPLE.md).
create table contributions (
  id text primary key,
  email text not null,
  person text references people(id) on delete cascade,
  kind text not null check (kind in ('review', 'change', 'nominate', 'new-ladder', 'credential')),
  ladder text,
  issue integer,
  units integer not null default 1 check (units between 1 and 200),
  name text not null default '',
  credit boolean not null default false,
  fp text,
  flagged boolean not null default false,
  status text not null check (status in ('pending', 'confirmed')),
  created_at timestamptz not null,
  recorded_at timestamptz not null,
  confirmed_at timestamptz
);

-- Only First Rungs' own server reads or writes. With row security on and no policy, a public key opens nothing.
alter table people enable row level security;
alter table mentor_keys enable row level security;
alter table receipts enable row level security;
alter table maintainers enable row level security;
alter table verifications enable row level security;
alter table suggestions enable row level security;
alter table contributions enable row level security;
