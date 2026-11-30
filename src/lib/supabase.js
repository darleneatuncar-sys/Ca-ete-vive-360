import { createClient } from '@supabase/supabase-js'

// Credenciales del proyecto Supabase (proyecto nuevo).
export const SUPABASE_URL = 'https://fibxgptsxhtrdoqxvbsx.supabase.co'
export const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_PL3rb4-A9L3KYtVuCPvKIA_z-tqJlpm'

// Si faltan credenciales, la app funciona con datos simulados (modo demo).
export const usandoModoDemo =
  !SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY

export const supabase = usandoModoDemo
  ? null
  : createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)

// Credenciales simples para identificar acceso de Administrador vs Turista.
export const ADMIN_CREDENTIALS = {
  user: 'admin',
  pass: 'canete360',
}
