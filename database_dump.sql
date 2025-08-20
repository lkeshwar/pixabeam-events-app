-- Extensions (for UUIDs and case-insensitive email)
create extension if not exists pgcrypto;
create extension if not exists citext;

-- Drop (for re-runs during testing)
drop table if exists rsvps cascade;
drop table if exists events cascade;
drop table if exists users cascade;

-- Users
create table users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email citext not null unique,
  created_at timestamptz not null default now()
); 

-- Events
create table events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  date timestamptz not null,
  city text not null,
  -- Keep events even if the creator account is deleted
  created_by uuid null references users(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint date_in_future check (date > '2000-01-01'::timestamptz)
);

-- RSVPs
create table rsvps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  event_id uuid not null references events(id) on delete cascade,
  status text not null check (status in ('Yes','No','Maybe')),
  created_at timestamptz not null default now(),
  constraint unique_user_event unique (user_id, event_id)
);

-- Helpful indexes
create index idx_events_date on events(date);
create index idx_events_city on events(city);
create index idx_rsvps_event on rsvps(event_id);
create index idx_rsvps_user on rsvps(user_id);

-- Sample Users (10)
insert into users (name, email) values
('Alice Kumar','alice@example.com'),
('Bharat Rao','bharat@example.com'),
('Chitra N','chitra@example.com'),
('Deepak S','deepak@example.com'),
('Esha M','esha@example.com'),
('Farhan I','farhan@example.com'),
('Gauri P','gauri@example.com'),
('Harish V','harish@example.com'),
('Ira T','ira@example.com'),
('Jatin K','jatin@example.com');

-- Sample Events (5) — dates in the near future; map creator by email
insert into events (title, description, date, city, created_by)
values
('Founders Meetup', 'Networking for early-stage builders', now() + interval '7 days', 'Bengaluru', (select id from users where email='alice@example.com')),
('Next.js Workshop', 'Hands-on with App Router & SSR', now() + interval '10 days', 'Shivamogga', (select id from users where email='bharat@example.com')),
('Supabase 101', 'Intro to Postgres + RLS', now() + interval '14 days', 'Mysuru', (select id from users where email='chitra@example.com')),
('Design Systems Night', 'Talks on UI libraries', now() + interval '20 days', 'Mangaluru', (select id from users where email='deepak@example.com')),
('AI Builders Circle', 'Sharing LLM project demos', now() + interval '25 days', 'Bengaluru', (select id from users where email='esha@example.com'));

-- Sample RSVPs (20)
-- Helper macro idea: pick users by email & events by title
insert into rsvps (user_id, event_id, status) values
((select id from users where email='alice@example.com'),  (select id from events where title='Founders Meetup'), 'Yes'),
((select id from users where email='bharat@example.com'), (select id from events where title='Founders Meetup'), 'Maybe'),
((select id from users where email='chitra@example.com'), (select id from events where title='Founders Meetup'), 'No'),
((select id from users where email='deepak@example.com'), (select id from events where title='Founders Meetup'), 'Yes'),

((select id from users where email='esha@example.com'),   (select id from events where title='Next.js Workshop'), 'Yes'),
((select id from users where email='farhan@example.com'), (select id from events where title='Next.js Workshop'), 'Maybe'),
((select id from users where email='gauri@example.com'),  (select id from events where title='Next.js Workshop'), 'Yes'),
((select id from users where email='harish@example.com'), (select id from events where title='Next.js Workshop'), 'No'),

((select id from users where email='ira@example.com'),    (select id from events where title='Supabase 101'), 'Yes'),
((select id from users where email='jatin@example.com'),  (select id from events where title='Supabase 101'), 'Maybe'),
((select id from users where email='alice@example.com'),  (select id from events where title='Supabase 101'), 'Maybe'),
((select id from users where email='bharat@example.com'), (select id from events where title='Supabase 101'), 'Yes'),

((select id from users where email='chitra@example.com'), (select id from events where title='Design Systems Night'), 'Yes'),
((select id from users where email='deepak@example.com'), (select id from events where title='Design Systems Night'), 'Maybe'),
((select id from users where email='esha@example.com'),   (select id from events where title='Design Systems Night'), 'Yes'),
((select id from users where email='farhan@example.com'), (select id from events where title='Design Systems Night'), 'No'),

((select id from users where email='gauri@example.com'),  (select id from events where title='AI Builders Circle'), 'Yes'),
((select id from users where email='harish@example.com'), (select id from events where title='AI Builders Circle'), 'Maybe'),
((select id from users where email='ira@example.com'),    (select id from events where title='AI Builders Circle'), 'No'),
((select id from users where email='jatin@example.com'),  (select id from events where title='AI Builders Circle'), 'Yes');
