import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Sale {
  id: number;
  fecha: string;
  producto: string;
  categoria: string;
  monto: number;
  cantidad: number;
  created_at?: string;
}
