-- Home page car cards. Matches lib/home-cards/types.ts (camelCase there, snake_case here).
-- Run in Supabase: SQL Editor → paste → Run (or `supabase db push` with the CLI).

create table if not exists public.home_cards (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null,                       -- links to /products/{slug}
  title       text not null check (char_length(title) between 1 and 40),
  subtitle    text not null default '' check (char_length(subtitle) <= 80),
  image_url   text not null check (image_url like 'https://%'),
  position    integer not null default 0,
  is_visible  boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists home_cards_position_idx on public.home_cards (position);

-- Keep updated_at current on every edit.
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists home_cards_updated_at on public.home_cards;
create trigger home_cards_updated_at before update on public.home_cards
for each row execute function public.set_updated_at();

-- Row Level Security: anyone may read visible cards; nobody may write through the public key.
-- The admin writes from the Next.js server with the service role key, which bypasses RLS.
alter table public.home_cards enable row level security;

drop policy if exists "Public can read visible cards" on public.home_cards;
create policy "Public can read visible cards" on public.home_cards
  for select using (is_visible);

-- Starting data: the same cards as data/home-cards.json.
insert into public.home_cards (slug, title, subtitle, image_url, position) values
  ('model3',     'Model 3',    'Спорт седан',                        'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Model-3-Premium-Hero-Desktop-LHD-US.jpg', 0),
  ('modely',     'Model Y',    'Дунд оврын цахилгаан SUV',           'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Model-Y-Premium-Hero-Desktop-NA.jpg',     1),
  ('cybertruck', 'Cybertruck', 'Пикап машиныг шинээр тодорхойлогч',  'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Cybertruck-Hero-Desktop-NA-SA-APAC.png',   2),
  ('roadster',   'Roadster',   'Жинхэнэ нисгэгчийн машин',           'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Roadster-01-Hero-Desktop.jpg',            3),
  ('robotaxi',   'Robotaxi',   'Хүн бүрт бие даасан жолоодлого',     'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Robotaxi-End-Desktop-v2.jpg',            4);
