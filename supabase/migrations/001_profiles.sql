-- Étape à faire une seule fois dans Supabase : "SQL Editor" > coller tout ce fichier > "Run".
-- Crée la table des profils, protège les données, et crée un profil automatiquement à chaque inscription.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  lang text not null default 'fr' check (lang in ('fr', 'en')),
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

-- Chaque utilisateur ne voit et ne modifie que son propre profil.
alter table public.profiles enable row level security;

drop policy if exists "profil: lecture par son propriétaire" on public.profiles;
create policy "profil: lecture par son propriétaire"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profil: modification par son propriétaire" on public.profiles;
create policy "profil: modification par son propriétaire"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    -- un utilisateur ne peut pas se donner le rôle admin tout seul
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

-- Création automatique du profil quand quelqu'un s'inscrit.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, lang)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    case when new.raw_user_meta_data ->> 'lang' = 'en' then 'en' else 'fr' end
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
