-- ============================================================
-- Миграция: описание и способ приготовления для рецептов
-- ============================================================

alter table public.recipes
  add column if not exists description text,
  add column if not exists preparation_method jsonb;