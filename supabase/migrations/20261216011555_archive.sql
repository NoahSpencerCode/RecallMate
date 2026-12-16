-- Archive: put a study pack or a profession away without losing anything.
-- Archived cards leave reviews, due counts and the forecast, and an archived
-- profession opens no new cards. Restoring brings them back with every due
-- date moved on by the days spent archived, so the schedule (and a pack's
-- drip of new cards) picks up where it left off instead of arriving all at once.

alter table public.memories add column archived_on date;
alter table public.profession_enrollments add column archived_on date;

comment on column public.memories.archived_on is 'Set while the card''s study pack is archived (the local date it was archived).';
comment on column public.profession_enrollments.archived_on is 'Set while the profession is archived (the local date it was archived).';

-- ---------------------------------------------------------------------------
-- Study packs: a user's pack is the set of their memories with that pack_id.
-- ---------------------------------------------------------------------------

-- Archives the caller's cards from one pack; returns how many were archived.
create function public.archive_pack(p_pack_id text, p_today date)
returns int
language plpgsql
security invoker
set search_path = ''
as $$
declare
  archived int;
begin
  if (select auth.uid()) is null then
    raise exception 'You need to be signed in' using errcode = '42501';
  end if;
  perform public.assert_local_today(p_today);
  update public.memories
     set archived_on = p_today
   where user_id = (select auth.uid()) and pack_id = p_pack_id and archived_on is null;
  get diagnostics archived = row_count;
  return archived;
end;
$$;

-- Brings a pack's archived cards back, each due date moved on by the days it was
-- archived; returns how many were restored.
create function public.restore_pack(p_pack_id text, p_today date)
returns int
language plpgsql
security invoker
set search_path = ''
as $$
declare
  restored int;
begin
  if (select auth.uid()) is null then
    raise exception 'You need to be signed in' using errcode = '42501';
  end if;
  perform public.assert_local_today(p_today);
  update public.memories
     set due_on = due_on + greatest(p_today - archived_on, 0),
         archived_on = null
   where user_id = (select auth.uid()) and pack_id = p_pack_id and archived_on is not null;
  get diagnostics restored = row_count;
  return restored;
end;
$$;

-- Per-pack progress, now with how many of the pack's cards are archived.
create or replace view public.my_pack_progress
with (security_invoker = true) as
select pack_id,
       count(*)::int as card_count,
       count(*) filter (where review_count > 0)::int as started_count,
       count(*) filter (where stage >= 5)::int as mastered_count,
       count(*) filter (where archived_on is not null)::int as archived_count
  from public.memories
 where pack_id is not null
 group by pack_id;

-- ---------------------------------------------------------------------------
-- Professions
-- ---------------------------------------------------------------------------

create function public.archive_profession(p_profession_id text, p_today date)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'You need to be signed in' using errcode = '42501';
  end if;
  perform public.assert_local_today(p_today);
  update public.profession_enrollments
     set archived_on = coalesce(archived_on, p_today)
   where user_id = v_uid and profession_id = p_profession_id;
  if not found then
    raise exception 'Start this profession first' using errcode = 'P0002';
  end if;
end;
$$;

-- Brings an archived profession back, its cards' due dates moved on by the days it was archived.
create function public.restore_profession(p_profession_id text, p_today date)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_archived date;
begin
  if v_uid is null then
    raise exception 'You need to be signed in' using errcode = '42501';
  end if;
  perform public.assert_local_today(p_today);
  select archived_on into v_archived
    from public.profession_enrollments
   where user_id = v_uid and profession_id = p_profession_id
     for update;
  if not found then
    raise exception 'Start this profession first' using errcode = 'P0002';
  end if;
  if v_archived is null then
    return;
  end if;
  update public.profession_card_states
     set due_on = due_on + greatest(p_today - v_archived, 0)
   where user_id = v_uid and profession_id = p_profession_id;
  update public.profession_enrollments
     set archived_on = null
   where user_id = v_uid and profession_id = p_profession_id;
end;
$$;

-- Opening refuses while the profession is archived ({"status": "archived"}).
create or replace function public.open_next_profession_card(p_profession_id text, p_today date)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  e public.profession_enrollments;
  v_due int;
  c public.profession_cards;
  v_opened_today int;
begin
  if v_uid is null then
    raise exception 'You need to be signed in' using errcode = '42501';
  end if;
  perform public.assert_local_today(p_today);

  -- Locking the enrolment serialises double taps and placement changes.
  select * into e
    from public.profession_enrollments
   where user_id = v_uid and profession_id = p_profession_id
     for update;
  if not found then
    raise exception 'Start this profession first' using errcode = 'P0002';
  end if;
  if e.archived_on is not null then
    return jsonb_build_object('status', 'archived');
  end if;

  select count(*) into v_due
    from public.profession_card_states s
    join public.profession_cards pc on pc.id = s.card_id
   where s.user_id = v_uid
     and s.profession_id = p_profession_id
     and s.due_on <= p_today
     and not pc.retired;
  if v_due > 0 then
    return jsonb_build_object('status', 'reviews_due', 'due', v_due);
  end if;

  select pc.* into c
    from public.profession_cards pc
   where pc.profession_id = p_profession_id
     and not pc.retired
     and pc.position >= e.start_position
     and not exists (
       select 1 from public.profession_card_states s where s.user_id = v_uid and s.card_id = pc.id)
   order by pc.position, pc.id
   limit 1;
  if not found then
    return jsonb_build_object('status', 'done');
  end if;

  insert into public.profession_card_states (user_id, card_id, profession_id, stage, due_on, opened_on)
  values (v_uid, c.id, p_profession_id, 0, p_today + 1, p_today);

  select count(*) into v_opened_today
    from public.profession_card_states
   where user_id = v_uid and profession_id = p_profession_id and opened_on = p_today;

  return jsonb_build_object(
    'status', 'opened',
    'opened_today', v_opened_today,
    'card', to_jsonb(c) || jsonb_build_object(
      'stage', 0,
      'module_title', (select m.title from public.profession_modules m where m.id = c.module_id)));
end;
$$;

-- An archived profession has no due cards.
create or replace function public.profession_due_cards(p_profession_id text, p_today date, p_limit int default 200)
returns table (
  id text,
  module_id text,
  module_title text,
  "position" int,
  kind text,
  difficulty smallint,
  title text,
  body text,
  answer text,
  accepted_answers text[],
  answer_display text,
  search_query text,
  refs text[],
  tags text[],
  as_of date,
  stage int,
  due_on date,
  review_count int
)
language sql
stable
security invoker
set search_path = ''
as $$
  select c.id, c.module_id, md.title, c.position, c.kind, c.difficulty,
         c.title, c.body, c.answer, c.accepted_answers, c.answer_display, c.search_query,
         c.refs, c.tags, c.as_of,
         s.stage, s.due_on, s.review_count
    from public.profession_card_states s
    join public.profession_cards c on c.id = s.card_id
    join public.profession_modules md on md.id = c.module_id
   where s.user_id = (select auth.uid())
     and s.profession_id = p_profession_id
     and s.due_on <= p_today
     and not c.retired
     and not exists (
           select 1 from public.profession_enrollments ae
            where ae.user_id = s.user_id and ae.profession_id = s.profession_id and ae.archived_on is not null)
   order by s.due_on, c.position, c.id
   limit least(greatest(coalesce(p_limit, 200), 1), 200);
$$;

-- Same as before, plus archived_on.
create or replace function public.get_profession_overview(p_today date)
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  with released as (
    select profession_id, count(*)::int as released
      from public.profession_cards
     where not retired
     group by profession_id
  ),
  mine as (
    select s.profession_id,
           count(*)::int as opened,
           count(*) filter (where s.stage >= 5)::int as mastered,
           count(*) filter (where s.due_on <= p_today)::int as due_today,
           count(*) filter (where s.due_on = p_today + 1)::int as due_tomorrow,
           count(*) filter (where s.opened_on = p_today)::int as opened_today,
           count(*) filter (where s.opened_on > p_today - 14)::int as opened_14d
      from public.profession_card_states s
      join public.profession_cards c on c.id = s.card_id and not c.retired
     where s.user_id = (select auth.uid())
     group by s.profession_id
  )
  select coalesce(jsonb_agg(jsonb_build_object(
           'id', p.id,
           'name', p.name,
           'tagline', p.tagline,
           'description', p.description,
           'icon', p.icon,
           'accent', p.accent,
           'gradient', to_jsonb(p.gradient),
           'planned_cards', p.planned_cards,
           'goal', p.goal,
           'goal_note', p.goal_note,
           'released_cards', coalesce(r.released, 0),
           'enrolled', e.user_id is not null,
           'started_at', e.started_at,
           'archived_on', e.archived_on,
           'start_position', coalesce(e.start_position, 0),
           'opened', coalesce(m.opened, 0),
           'mastered', coalesce(m.mastered, 0),
           'due_today', coalesce(m.due_today, 0),
           'due_tomorrow', coalesce(m.due_tomorrow, 0),
           'opened_today', coalesce(m.opened_today, 0),
           'opened_14d', coalesce(m.opened_14d, 0),
           'next', (
             select jsonb_build_object(
                      'module_id', c.module_id,
                      'module_title', md.title,
                      'tier', md.tier,
                      -- "Card N": the rank among released cards, not the raw position.
                      'rank', 1 + (select count(*)::int from public.profession_cards c2
                                    where c2.profession_id = p.id and not c2.retired and c2.position < c.position))
               from public.profession_cards c
               join public.profession_modules md on md.id = c.module_id
              where e.user_id is not null
                and c.profession_id = p.id
                and not c.retired
                and c.position >= e.start_position
                and not exists (
                  select 1 from public.profession_card_states s
                   where s.user_id = (select auth.uid()) and s.card_id = c.id)
              order by c.position, c.id
              limit 1)
         ) order by p.position, p.id), '[]'::jsonb)
    from public.professions p
    left join released r on r.profession_id = p.id
    left join public.profession_enrollments e on e.profession_id = p.id and e.user_id = (select auth.uid())
    left join mine m on m.profession_id = p.id;
$$;

-- Archived pack cards and archived professions are left out of every count.
create or replace function public.get_progress(p_today date)
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  with my_days as (
    select reviewed_on,
           count(*)::int as reviews,
           count(*) filter (where passed)::int as passed,
           count(*) filter (where profession_card_id is null)::int as memory_reviews
      from public.reviews
     where user_id = (select auth.uid())
     group by reviewed_on
  ),
  islands as (
    select reviewed_on,
           reviewed_on - (row_number() over (order by reviewed_on))::int as grp
      from my_days
  ),
  runs as (
    select max(reviewed_on) as last_day, count(*)::int as len
      from islands
     group by grp
  ),
  mem as (
    select count(*)::int as total,
           count(*) filter (where due_on <= p_today)::int as due_today,
           count(*) filter (where review_count = 0)::int as fresh,
           count(*) filter (where review_count > 0 and stage < 5)::int as learning,
           count(*) filter (where stage >= 5)::int as mastered
      from public.memories
     where user_id = (select auth.uid())
       and archived_on is null
  ),
  prof as (
    select count(*)::int as total,
           count(*) filter (where s.due_on <= p_today)::int as due_today,
           count(*) filter (where s.review_count = 0)::int as fresh,
           count(*) filter (where s.review_count > 0 and s.stage < 5)::int as learning,
           count(*) filter (where s.stage >= 5)::int as mastered
      from public.profession_card_states s
      join public.profession_cards c on c.id = s.card_id and not c.retired
     where s.user_id = (select auth.uid())
       and not exists (
           select 1 from public.profession_enrollments ae
            where ae.user_id = s.user_id and ae.profession_id = s.profession_id and ae.archived_on is not null)
  )
  select jsonb_build_object(
    'current_streak', coalesce(
      (select len from runs where last_day >= p_today - 1 order by last_day desc limit 1), 0),
    'best_streak', coalesce((select max(len) from runs), 0),
    'reviewed_today', coalesce((select reviews from my_days where reviewed_on = p_today), 0),
    'reviewed_today_memories', coalesce((select memory_reviews from my_days where reviewed_on = p_today), 0),
    'total_reviews', coalesce((select sum(reviews) from my_days), 0),
    'accuracy_30d', (
      select case when sum(reviews) > 0 then round(sum(passed)::numeric / sum(reviews), 3) end
        from my_days where reviewed_on > p_today - 30),
    'memories', (select to_jsonb(mem) from mem),
    'profession_cards', (select to_jsonb(prof) from prof),
    'activity', coalesce((
      select jsonb_agg(jsonb_build_object('day', reviewed_on, 'count', reviews) order by reviewed_on)
        from my_days where reviewed_on > p_today - 84), '[]'::jsonb),
    'forecast', (
      select jsonb_agg(jsonb_build_object('day', d, 'count', (
               select count(*)::int from public.memories m
                where m.user_id = (select auth.uid())
                  and m.archived_on is null
                  and case when d = p_today then m.due_on <= d else m.due_on = d end
             ) + (
               select count(*)::int
                 from public.profession_card_states s
                 join public.profession_cards c on c.id = s.card_id and not c.retired
                where s.user_id = (select auth.uid())
                  and case when d = p_today then s.due_on <= d else s.due_on = d end
                  and not exists (
                     select 1 from public.profession_enrollments ae
                      where ae.user_id = s.user_id and ae.profession_id = s.profession_id and ae.archived_on is not null)
             )) order by d)
        from (select (p_today + i) as d from generate_series(0, 6) as i) as days)
  );
$$;

revoke all on function public.archive_pack(text, date) from public, anon;
revoke all on function public.restore_pack(text, date) from public, anon;
revoke all on function public.archive_profession(text, date) from public, anon;
revoke all on function public.restore_profession(text, date) from public, anon;
grant execute on function public.archive_pack(text, date) to authenticated;
grant execute on function public.restore_pack(text, date) to authenticated;
grant execute on function public.archive_profession(text, date) to authenticated;
grant execute on function public.restore_profession(text, date) to authenticated;
