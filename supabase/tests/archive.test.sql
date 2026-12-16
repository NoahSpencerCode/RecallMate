-- Archiving study packs and professions: run with `npm run db:test`.
-- Archived cards leave reviews, counts and the forecast; restoring brings them
-- back with due dates moved on by the days spent archived. Rolls everything back.

begin;
create extension if not exists pgtap with schema extensions;

select plan(22);

insert into auth.users (id, email, aud, role, instance_id)
values
  ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee', 'e@test.dev', 'authenticated', 'authenticated', '00000000-0000-0000-0000-000000000000'),
  ('ffffffff-ffff-4fff-8fff-ffffffffffff', 'f@test.dev', 'authenticated', 'authenticated', '00000000-0000-0000-0000-000000000000');

create function pg_temp.act_as(uid uuid) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', uid, 'role', 'authenticated')::text, true);
  set local role authenticated;
$$;

-- A small pack and a small profession.
insert into public.pack_categories (id, name, tagline) values ('arch-cat', 'Archive tests', 'For tests');
insert into public.packs (id, category_id, title, course, description) values ('arch-pack', 'arch-cat', 'Pack', 'Course', 'A fixture.');
insert into public.pack_cards (id, pack_id, position, title, body)
values ('arch-pack/one', 'arch-pack', 0, 'One?', 'One'),
       ('arch-pack/two', 'arch-pack', 1, 'Two?', 'Two'),
       ('arch-pack/three', 'arch-pack', 2, 'Three?', 'Three');

insert into public.professions (id, name, tagline, description, icon, accent, gradient, planned_cards, position)
values ('arch-prof', 'Archive Profession', 'For tests', 'A fixture.', 'school', '#6C4DFF', array['#6C4DFF', '#B44DFF'], 3, 97);
insert into public.profession_tiers (profession_id, tier, slug, name, milestone, summary, planned_cards)
values ('arch-prof', 0, 'basics', 'Basics', 'PhD', 'You know the basics.', 3);
insert into public.profession_modules (id, profession_id, tier, position, title, summary, planned_cards)
values ('arch-prof/intro', 'arch-prof', 0, 0, 'Intro', 'Start here.', 3);
insert into public.profession_cards (id, profession_id, module_id, position, kind, difficulty, title, body)
values ('arch-prof/a', 'arch-prof', 'arch-prof/intro', 0, 'definition', 1, 'A?', 'A'),
       ('arch-prof/b', 'arch-prof', 'arch-prof/intro', 1, 'definition', 1, 'B?', 'B'),
       ('arch-prof/c', 'arch-prof', 'arch-prof/intro', 2, 'definition', 1, 'C?', 'C');

-- ---------------------------------------------------------------- packs
select pg_temp.act_as('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee');
select is(public.add_pack('arch-pack', current_date, 0), 3, 'the pack is added, every card due today');
select is(public.archive_pack('arch-pack', current_date), 3, 'archiving a pack archives its cards');
select is(
  (select count(*)::int from public.memories where pack_id = 'arch-pack' and archived_on = current_date), 3,
  'each card records the day it was archived');
select is(public.archive_pack('arch-pack', current_date), 0, 'archiving again changes nothing');
select is((public.get_progress(current_date) -> 'memories' ->> 'total')::int, 0, 'archived cards leave the card mix');
select is((public.get_progress(current_date) -> 'memories' ->> 'due_today')::int, 0, 'and the due count');
select is((select (public.get_progress(current_date) -> 'forecast' -> 0 ->> 'count')::int), 0, 'and the forecast');
select is((select archived_count from public.my_pack_progress where pack_id = 'arch-pack'), 3, 'pack progress counts archived cards');

-- Ten days pass while it is archived.
reset role;
update public.memories set archived_on = current_date - 10 where pack_id = 'arch-pack';
select pg_temp.act_as('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee');
select is(public.restore_pack('arch-pack', current_date), 3, 'restoring brings every card back');
select is(
  (select count(*)::int from public.memories where pack_id = 'arch-pack' and due_on = current_date + 10 and archived_on is null), 3,
  'due dates move on by the ten days spent archived');
select is((public.get_progress(current_date) -> 'memories' ->> 'total')::int, 3, 'restored cards count again');

select pg_temp.act_as('ffffffff-ffff-4fff-8fff-ffffffffffff');
select is(public.restore_pack('arch-pack', current_date), 0, 'nobody else can touch these cards');

-- ---------------------------------------------------------------- professions
select pg_temp.act_as('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee');
select throws_ok($$ select public.archive_profession('arch-prof', current_date) $$, 'P0002', null,
  'only a started profession can be archived');
select lives_ok($$ select public.start_profession('arch-prof', 0) $$, 'the profession starts');

-- Two cards are open and due today.
reset role;
insert into public.profession_card_states (user_id, card_id, profession_id, stage, due_on, opened_on)
values ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee', 'arch-prof/a', 'arch-prof', 1, current_date, current_date - 3),
       ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee', 'arch-prof/b', 'arch-prof', 1, current_date, current_date - 3);
select pg_temp.act_as('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee');

select is((select count(*)::int from public.profession_due_cards('arch-prof', current_date)), 2, 'two cards are due');
select lives_ok($$ select public.archive_profession('arch-prof', current_date) $$, 'the profession is archived');
select is((select count(*)::int from public.profession_due_cards('arch-prof', current_date)), 0,
  'an archived profession has no due cards');
select is(public.open_next_profession_card('arch-prof', current_date) ->> 'status', 'archived',
  'and opens no new cards');
select is((public.get_progress(current_date) -> 'profession_cards' ->> 'total')::int, 0,
  'its cards leave the counts');
select ok(
  (select value ->> 'archived_on' is not null
     from jsonb_array_elements(public.get_profession_overview(current_date)) where value ->> 'id' = 'arch-prof'),
  'the overview says it is archived');

-- Five days pass while it is archived.
reset role;
update public.profession_enrollments set archived_on = current_date - 5 where profession_id = 'arch-prof';
select pg_temp.act_as('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee');
select lives_ok($$ select public.restore_profession('arch-prof', current_date) $$, 'the profession is restored');
select is(
  (select count(*)::int from public.profession_card_states
    where profession_id = 'arch-prof' and due_on = current_date + 5),
  2, 'its due dates move on by the five days spent archived');

select * from finish();
rollback;
