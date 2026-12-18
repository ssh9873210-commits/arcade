-- 과학T의 오락실 · 실시간 설정 (입장 비밀번호, 게임 숨기기)
-- Supabase 프로젝트 block-puzzle 에 이미 적용돼 있어요. 기록용 파일이에요.
-- 다른 프로젝트로 옮길 때 SQL Editor 에 붙여 넣어 실행하면 돼요. (여러 번 실행해도 괜찮아요)
-- 처음 관리자 비밀번호는 teacher2026 이에요. 관리 화면(admin.html)에서 꼭 바꾸세요.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.arcade_settings (
  id int primary key default 1 check (id = 1),
  entry_pw text not null default '2026',
  entry_ver int not null default 1,
  admin_hash text not null,
  hidden text[] not null default '{}',
  updated_at timestamptz not null default now()
);
alter table public.arcade_settings enable row level security;
revoke all on public.arcade_settings from anon, authenticated;

insert into public.arcade_settings (id, entry_pw, admin_hash)
values (1, '2026', extensions.crypt('teacher2026', extensions.gen_salt('bf')))
on conflict (id) do nothing;

create or replace function public.arcade_state()
returns json language sql security definer set search_path = public, extensions stable as $$
  select json_build_object('hidden', hidden, 'ver', entry_ver, 'locked', entry_pw <> '')
  from arcade_settings where id = 1;
$$;

create or replace function public.arcade_enter(p_pw text)
returns int language plpgsql security definer set search_path = public, extensions as $$
declare s arcade_settings;
begin
  select * into s from arcade_settings where id = 1;
  if s.entry_pw = '' or trim(coalesce(p_pw,'')) = s.entry_pw then return s.entry_ver; end if;
  perform pg_sleep(0.4);
  return null;
end $$;

create or replace function public.arcade_admin_get(p_admin text)
returns json language plpgsql security definer set search_path = public, extensions as $$
declare s arcade_settings;
begin
  select * into s from arcade_settings where id = 1;
  if s.admin_hash <> crypt(coalesce(p_admin,''), s.admin_hash) then
    perform pg_sleep(0.6);
    raise exception 'bad_admin';
  end if;
  return json_build_object('entry_pw', s.entry_pw, 'hidden', s.hidden, 'ver', s.entry_ver, 'updated_at', s.updated_at);
end $$;

create or replace function public.arcade_admin_set(p_admin text, p_entry_pw text default null, p_hidden text[] default null, p_new_admin text default null, p_kick boolean default false)
returns json language plpgsql security definer set search_path = public, extensions as $$
declare s arcade_settings;
begin
  select * into s from arcade_settings where id = 1 for update;
  if s.admin_hash <> crypt(coalesce(p_admin,''), s.admin_hash) then
    perform pg_sleep(0.6);
    raise exception 'bad_admin';
  end if;
  if p_entry_pw is not null and trim(p_entry_pw) <> s.entry_pw then
    s.entry_pw := trim(p_entry_pw);
    s.entry_ver := s.entry_ver + 1;
  elsif p_kick then
    s.entry_ver := s.entry_ver + 1;
  end if;
  if p_hidden is not null then s.hidden := p_hidden; end if;
  if p_new_admin is not null then
    if length(trim(p_new_admin)) < 4 then raise exception 'admin_too_short'; end if;
    s.admin_hash := crypt(trim(p_new_admin), gen_salt('bf'));
  end if;
  update arcade_settings set entry_pw = s.entry_pw, entry_ver = s.entry_ver, hidden = s.hidden,
    admin_hash = s.admin_hash, updated_at = now() where id = 1;
  return json_build_object('entry_pw', s.entry_pw, 'hidden', s.hidden, 'ver', s.entry_ver);
end $$;

revoke all on function public.arcade_state() from public;
revoke all on function public.arcade_enter(text) from public;
revoke all on function public.arcade_admin_get(text) from public;
revoke all on function public.arcade_admin_set(text, text, text[], text, boolean) from public;
grant execute on function public.arcade_state() to anon, authenticated;
grant execute on function public.arcade_enter(text) to anon, authenticated;
grant execute on function public.arcade_admin_get(text) to anon, authenticated;
grant execute on function public.arcade_admin_set(text, text, text[], text, boolean) to anon, authenticated;

-- ── 토스트집 랭킹 (toast_ranking · toast_submit · toast_top · toast_admin_clear)
-- 전체 SQL은 minigame 저장소 toast-shop/supabase/ranking.sql 에 있어요.
-- toast_admin_clear(p_admin)는 위 arcade_settings의 관리자 비밀번호로 확인해요.
-- toast_admin_delete(p_admin, p_nickname): 토스트집 랭킹에서 닉네임 하나만 지워요 (관리자 비밀번호 확인)

-- ── 게임 랭킹 관리 (관리자 페이지 '🏆 게임 랭킹 관리')
-- arcade_admin_ok(p_admin): 관리자 비밀번호 확인 (내부용, anon 직접 호출 막음)
-- arcade_rank_list(p_admin, p_game, p_limit) → (key, nickname, score)
-- arcade_rank_delete(p_admin, p_game, p_key) / arcade_rank_clear(p_admin, p_game)
-- p_game: toast → toast_ranking, breaker → cosmic_ranking(id), blukus → ranking(name)
-- 새 게임에 랭킹을 붙이면 세 함수의 if 분기와 admin.html의 RANK_GAMES에 한 줄씩 추가해요.
