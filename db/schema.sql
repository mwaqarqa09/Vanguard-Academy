-- Vanguard English Academy schema (Postgres / Neon)
create table if not exists users (
  id serial primary key,
  email text unique not null,
  name text not null,
  role text not null check (role in ('student', 'teacher', 'admin')),
  track text check (track in ('A', 'B', 'C')),
  password_hash text not null,
  lessons_done int not null default 0,
  last_active timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists live_sessions (
  id serial primary key,
  title text not null,
  track text not null check (track in ('A', 'B', 'C')),
  day int not null check (day between 0 and 4),
  hour int not null check (hour between 7 and 21),
  link text not null,
  teacher_id int references users(id) on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists quiz_attempts (
  id serial primary key,
  user_id int not null references users(id) on delete cascade,
  question_id text not null,
  correct boolean not null,
  created_at timestamptz not null default now()
);
create index if not exists quiz_attempts_user on quiz_attempts(user_id);
