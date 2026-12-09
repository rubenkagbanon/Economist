-- Type de publication (étude, recherche, mémoire, thèse…), choisi par le
-- rédacteur et affiché à côté du temps de lecture. Optionnel : vide = article.

alter table public.articles add column if not exists kind text;
alter table public.articles drop constraint if exists articles_kind_check;
alter table public.articles add constraint articles_kind_check
  check (kind is null or kind in ('etude','recherche','analyse','memoire','these','rapport','tribune'));
