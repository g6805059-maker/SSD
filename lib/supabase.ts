import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lijlvqlroutxseppdfqa.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxpamx2cWxyb3V0eHNlcHBkZnFhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzMDA4MDIsImV4cCI6MjA3OTg3NjgwMn0.uGbxuiu3nsqRYp9YVPeCu0nhB6r_mbjj4JKTEj_usgM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Interfaz para la tabla de usuarios ciudadanos (si se usa en el futuro para registro)
export interface Usuario {
  id?: string;
  cedula: string;
  nombre: string;
  apellido: string;
  email: string;
  provincia: string;
  ciudad: string;
  parroquia: string;
  zona_policial: number;
  password_hash: string;
  pin_hash: string;
  profile_photo_url?: string;
  created_at?: string;
}