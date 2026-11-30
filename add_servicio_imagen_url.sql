-- Ejecutar una sola vez en el SQL Editor del proyecto Supabase usado por la web.
-- Agrega un campo opcional para guardar la fotografía subida desde el CRUD.
ALTER TABLE servicio
ADD COLUMN IF NOT EXISTS imagen_url TEXT;
