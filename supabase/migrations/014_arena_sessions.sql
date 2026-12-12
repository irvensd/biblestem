-- Apply forward only on the reviewed 013 schema. No reset or seed is needed.
begin;

create table public.arena_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  topic text not null check (topic in ('isaiah','suffering','lachish')),
  difficulty text not null check (difficulty in ('Beginner','Intermediate','Advanced')),
  mode text not null check (mode in ('Guided','Independent')),
  topic_version int not null default 1,
  status text not null default 'active' check (status in ('active','paused','completed','abandoned')),
  stage int not null default 0 check (stage between 0 and 2),
  version int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index arena_user_recent on public.arena_sessions(user_id,updated_at desc);
alter table public.arena_sessions enable row level security;
revoke all on public.arena_sessions from anon, authenticated, public;
grant select, delete on public.arena_sessions to authenticated;
grant insert(id,user_id,topic,difficulty,mode) on public.arena_sessions to authenticated;
grant update(stage,status,version) on public.arena_sessions to authenticated;
create policy arena_owner on public.arena_sessions for all to authenticated
using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);

create function public.guard_arena_transition() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if new.version <> old.version + 1 or not (
    (old.status='active' and new.status='active' and new.stage=old.stage+1)
    or (new.stage=old.stage and (
      (old.status='active' and new.status='paused')
      or (old.status='paused' and new.status='active')
      or (old.status in ('active','paused') and new.status='abandoned')
      or (old.status='active' and old.stage=2 and new.status='completed')
    ))
  ) then
    raise exception 'Invalid training session transition';
  end if;
  new.updated_at := now();
  return new;
end;
$$;
create trigger check_arena_transition before update on public.arena_sessions
for each row execute function public.guard_arena_transition();

-- Keep the existing client signature. Authorize the caller independently.
create or replace function public.increment_profile_study_time(p_user_id uuid,p_seconds bigint)
returns void language plpgsql security invoker set search_path = '' as $$
begin
  if auth.uid() is null or p_user_id is distinct from auth.uid() then
    raise exception 'Unauthorized' using errcode='42501';
  end if;
  if p_seconds between 1 and 28800 then
    update public.profiles set study_time_seconds=study_time_seconds+p_seconds,
      updated_at=now() where id=auth.uid();
  end if;
end;
$$;
revoke all on function public.increment_profile_study_time(uuid,bigint) from public,anon;
grant execute on function public.increment_profile_study_time(uuid,bigint) to authenticated;

commit;
