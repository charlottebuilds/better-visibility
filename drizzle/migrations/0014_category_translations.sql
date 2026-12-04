ALTER TABLE public.blog_categories
  ADD COLUMN name_en text NOT NULL DEFAULT '',
  ADD COLUMN name_es text NOT NULL DEFAULT '',
  ADD COLUMN slug_en text NOT NULL DEFAULT '',
  ADD COLUMN slug_es text NOT NULL DEFAULT '';