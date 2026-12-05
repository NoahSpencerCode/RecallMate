-- Professions beyond academia. Each profession names its own finish line ("PhD"
-- for Mathematics, "Pro" for Guitar) and can say what reaching it means; cards
-- can teach a physical technique.

alter table public.professions
  add column goal text not null default 'PhD' check (char_length(btrim(goal)) between 1 and 40),
  add column goal_note text check (goal_note is null or char_length(goal_note) <= 1000);

comment on column public.professions.goal is 'The label at the end of the progress bar, e.g. PhD or Pro.';
comment on column public.professions.goal_note is 'What reaching the goal means, shown under About. Null keeps the app''s PhD note.';

alter table public.profession_cards drop constraint profession_cards_kind_check;
alter table public.profession_cards add constraint profession_cards_kind_check check (kind in (
  'definition', 'concept', 'theorem', 'proof-idea', 'example', 'counterexample', 'problem',
  'formula', 'code', 'numbers', 'trade-off', 'landmark', 'misconception', 'technique'));

-- Same as before, plus the goal and its note. Replacing keeps the grants.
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
