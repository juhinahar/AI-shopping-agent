import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Only create Supabase client if we have the required environment variables
export const supabase = supabaseUrl && supabaseKey 
  ? createClient(supabaseUrl, supabaseKey)
  : null;

export interface PhoneRow {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  image: string;
  display: string;
  processor: string;
  ram: string;
  storage: string;
  rear_camera: string;
  front_camera: string;
  camera_features: string[];
  battery: string;
  charging: string;
  os: string;
  weight: string;
  dimensions: string;
  colors: string[];
  features: string[];
  rating: number;
  reviews: number;
  availability: string;
  launch_date: string;
  category: 'budget' | 'mid-range' | 'flagship' | 'gaming' | 'camera-focused';
  created_at?: string;
  updated_at?: string;
}
