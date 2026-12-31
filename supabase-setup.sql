-- Jalankan sekali di Supabase Dashboard > SQL Editor.
-- Keamanan akses tetap ditegakkan oleh Row Level Security di database.

create table if not exists public.app_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.study_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.question_packs (
  id text primary key,
  category text not null check (category in ('TIU', 'TWK', 'TKP')),
  title text not null,
  description text not null default '',
  source_url text not null,
  source_label text not null,
  questions jsonb not null default '[]'::jsonb,
  published boolean not null default false,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.app_admins enable row level security;
alter table public.study_state enable row level security;
alter table public.question_packs enable row level security;

drop policy if exists "pemilik dapat membaca status admin sendiri" on public.app_admins;
create policy "pemilik dapat membaca status admin sendiri"
  on public.app_admins for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "pengguna membaca progres sendiri" on public.study_state;
create policy "pengguna membaca progres sendiri"
  on public.study_state for select to authenticated
  using (user_id = (select auth.uid()));
drop policy if exists "pengguna membuat progres sendiri" on public.study_state;
create policy "pengguna membuat progres sendiri"
  on public.study_state for insert to authenticated
  with check (user_id = (select auth.uid()));
drop policy if exists "pengguna memperbarui progres sendiri" on public.study_state;
create policy "pengguna memperbarui progres sendiri"
  on public.study_state for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "publik melihat soal terbit dan pemilik melihat semua" on public.question_packs;
create policy "publik melihat soal terbit dan pemilik melihat semua"
  on public.question_packs for select to anon, authenticated
  using (
    published = true or exists (
      select 1 from public.app_admins a where a.user_id = (select auth.uid())
    )
  );
drop policy if exists "hanya pemilik menambah soal" on public.question_packs;
create policy "hanya pemilik menambah soal"
  on public.question_packs for insert to authenticated
  with check (
    created_by = (select auth.uid()) and exists (
      select 1 from public.app_admins a where a.user_id = (select auth.uid())
    )
  );
drop policy if exists "hanya pemilik memperbarui soal" on public.question_packs;
create policy "hanya pemilik memperbarui soal"
  on public.question_packs for update to authenticated
  using (exists (select 1 from public.app_admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.app_admins a where a.user_id = (select auth.uid())));
drop policy if exists "hanya pemilik menghapus soal" on public.question_packs;
create policy "hanya pemilik menghapus soal"
  on public.question_packs for delete to authenticated
  using (exists (select 1 from public.app_admins a where a.user_id = (select auth.uid())));

grant select on public.question_packs to anon, authenticated;
-- RLS membuat akun anonim tetap tidak dapat membaca baris admin.
-- Izin SELECT diperlukan agar policy soal dapat mengevaluasi pemeriksaan admin.
grant select on public.app_admins to anon, authenticated;
grant select, insert, update on public.study_state to authenticated;
grant insert, update, delete on public.question_packs to authenticated;

-- Setelah Evania membuat akun lewat situs dan emailnya dikonfirmasi,
-- ganti alamat berikut lalu jalankan statement ini untuk menjadikan akun pemilik.
-- insert into public.app_admins (user_id)
-- select id from auth.users where email = 'EMAIL_EVANIA_DI_SINI'
-- on conflict (user_id) do nothing;
