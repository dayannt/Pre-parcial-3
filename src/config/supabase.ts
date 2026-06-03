import { createClient } from '@supabase/supabase-js';

// TODO: Reemplaza estas variables con las credenciales de tu proyecto de Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://dummy-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'dummy-anon-key';

// Inicializar el cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
