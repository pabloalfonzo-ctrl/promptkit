-- Tabla de prompts aprobados
create table prompts (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  description text not null,
  prompt text not null,
  output_example text,
  tips text[],
  tools text[] not null,
  category text not null,
  needs text[],
  tags text[],
  author text,
  status text not null default 'approved',
  uses_count integer not null default 0,
  created_at timestamp with time zone default now()
);

-- Tabla de submissions de usuarios (pendientes de revisión)
create table submissions (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text not null,
  prompt text not null,
  output_example text not null,
  tips text,
  category text not null,
  tools text[] not null,
  author text,
  status text not null default 'pending',
  submitted_at timestamp with time zone default now()
);

-- Lectura pública de prompts aprobados
alter table prompts enable row level security;
create policy "Prompts públicos" on prompts
  for select using (status = 'approved');

-- Cualquiera puede enviar una submission
alter table submissions enable row level security;
create policy "Enviar submission" on submissions
  for insert with check (true);

-- Solo lectura interna de submissions (admin)
create policy "Admin lee submissions" on submissions
  for select using (false);
