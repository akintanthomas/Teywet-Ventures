create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'student'
    check (role in ('student', 'instructor', 'corporate_client', 'admin')),
  full_name text not null default '',
  email text unique,
  phone text,
  organization text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  category text not null,
  duration_weeks integer check (duration_weeks is null or duration_weeks > 0),
  delivery_mode text not null default 'hybrid'
    check (delivery_mode in ('hybrid', 'on_site', 'online')),
  tuition_ngn numeric(12, 2) check (tuition_ngn is null or tuition_ngn >= 0),
  tuition_usd numeric(12, 2) check (tuition_usd is null or tuition_usd >= 0),
  certification_level text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.course_modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  position integer not null check (position > 0),
  title text not null,
  summary text not null default '',
  duration_minutes integer check (duration_minutes is null or duration_minutes > 0),
  video_url text,
  manual_urls text[] not null default '{}',
  quiz jsonb not null default '[]'::jsonb,
  content jsonb not null default '{}'::jsonb,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (course_id, position)
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  course_id uuid not null references public.courses (id) on delete restrict,
  status text not null default 'pending'
    check (status in ('pending', 'active', 'completed', 'cancelled')),
  progress_percent integer not null default 0
    check (progress_percent between 0 and 100),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  payment_provider text
    check (payment_provider is null or payment_provider in ('paystack', 'flutterwave')),
  payment_reference text unique,
  provider_transaction_id text,
  payment_region text
    check (payment_region is null or payment_region in ('Nigeria', 'West Africa', 'International')),
  payment_currency text
    check (payment_currency is null or payment_currency in ('NGN', 'USD')),
  payment_amount numeric(12, 2)
    check (payment_amount is null or payment_amount >= 0),
  enrolled_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists enrollments_student_id_idx
  on public.enrollments (student_id);
create index if not exists enrollments_course_id_idx
  on public.enrollments (course_id);
create index if not exists enrollments_payment_status_idx
  on public.enrollments (payment_status);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null unique
    references public.enrollments (id) on delete restrict,
  graduate_profile_id uuid not null
    references public.profiles (id) on delete restrict,
  course_id uuid not null references public.courses (id) on delete restrict,
  verification_code text not null unique
    check (verification_code ~ '^TETA-[0-9]{4}-[0-9]{4,8}$'),
  issued_at timestamptz not null default now(),
  valid_until timestamptz,
  status text not null default 'valid'
    check (status in ('valid', 'revoked', 'expired')),
  created_at timestamptz not null default now()
);

create index if not exists certificates_graduate_profile_id_idx
  on public.certificates (graduate_profile_id);
create index if not exists certificates_course_id_idx
  on public.certificates (course_id);

create table if not exists public.rfq_submissions (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_person text not null,
  email text not null,
  phone text not null,
  country_region text not null
    check (country_region in ('Nigeria', 'West Africa', 'International')),
  department text not null,
  project_timeline text not null,
  project_description text not null,
  uploaded_file_urls text[] not null default '{}',
  status text not null default 'new'
    check (status in ('new', 'reviewing', 'quoted', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (cardinality(uploaded_file_urls) <= 10)
);

create index if not exists rfq_submissions_created_at_idx
  on public.rfq_submissions (created_at desc);
create index if not exists rfq_submissions_status_idx
  on public.rfq_submissions (status);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null
    check (category in ('structural_fabrication', 'cad_engineering', 'civil_construction')),
  client_sector text not null,
  location text not null,
  technical_scope text not null,
  deliverables_summary text not null,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_published_order_idx
  on public.projects (is_published, display_order);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

create or replace function public.prevent_profile_role_change()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.role is distinct from old.role
    and current_user not in ('postgres', 'service_role') then
    raise exception 'Profile roles cannot be changed by the account owner';
  end if;
  return new;
end;
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, role, full_name, email, phone)
  values (
    new.id,
    'student',
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email,
    new.raw_user_meta_data ->> 'phone'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke execute on function public.set_updated_at() from public, anon, authenticated;
revoke execute on function public.prevent_profile_role_change() from public, anon, authenticated;
revoke execute on function public.handle_new_auth_user() from public, anon, authenticated;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists profiles_prevent_role_change on public.profiles;
create trigger profiles_prevent_role_change
  before update on public.profiles
  for each row execute function public.prevent_profile_role_change();

drop trigger if exists courses_set_updated_at on public.courses;
create trigger courses_set_updated_at
  before update on public.courses
  for each row execute function public.set_updated_at();

drop trigger if exists course_modules_set_updated_at on public.course_modules;
create trigger course_modules_set_updated_at
  before update on public.course_modules
  for each row execute function public.set_updated_at();

drop trigger if exists enrollments_set_updated_at on public.enrollments;
create trigger enrollments_set_updated_at
  before update on public.enrollments
  for each row execute function public.set_updated_at();

drop trigger if exists rfq_submissions_set_updated_at on public.rfq_submissions;
create trigger rfq_submissions_set_updated_at
  before update on public.rfq_submissions
  for each row execute function public.set_updated_at();

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.course_modules enable row level security;
alter table public.enrollments enable row level security;
alter table public.certificates enable row level security;
alter table public.rfq_submissions enable row level security;
alter table public.projects enable row level security;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

drop policy if exists "Published courses are readable" on public.courses;
create policy "Published courses are readable"
  on public.courses for select to anon, authenticated
  using (is_published = true);

drop policy if exists "Published course modules are readable" on public.course_modules;
create policy "Published course modules are readable"
  on public.course_modules for select to anon, authenticated
  using (
    is_published = true
    and exists (
      select 1
      from public.courses
      where courses.id = course_modules.course_id
        and courses.is_published = true
    )
  );

drop policy if exists "Students can read their own enrollments" on public.enrollments;
create policy "Students can read their own enrollments"
  on public.enrollments for select to authenticated
  using (student_id = (select auth.uid()));

drop policy if exists "Graduates can read their own certificates" on public.certificates;
create policy "Graduates can read their own certificates"
  on public.certificates for select to authenticated
  using (graduate_profile_id = (select auth.uid()));

drop policy if exists "Published projects are readable" on public.projects;
create policy "Published projects are readable"
  on public.projects for select to anon, authenticated
  using (is_published = true);

grant usage on schema public to anon, authenticated, service_role;
grant select on public.courses, public.course_modules, public.projects
  to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select on public.enrollments, public.certificates to authenticated;
grant all privileges on all tables in schema public to service_role;
