// app/services/supabase.ts
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

const supabaseUrl = Constants.expoConfig?.extra?.supabaseUrl || process.env.SUPABASE_URL || '';
const supabaseAnonKey = Constants.expoConfig?.extra?.supabaseAnonKey || process.env.SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Database types
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          display_name: string | null;
          avatar_url: string | null;
          dietary_preferences: string[];
          allergies: string[];
          health_goals: Record<string, any>;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
      };
      pantry_items: {
        Row: {
          id: string;
          group_id: string;
          name: string;
          category: string;
          quantity: number;
          unit: string | null;
          expiry_date: string | null;
          barcode: string | null;
          image_url: string | null;
          nutritional_info: Record<string, any> | null;
          purchase_link: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['pantry_items']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['pantry_items']['Insert']>;
      };
      shopping_items: {
        Row: {
          id: string;
          list_id: string;
          name: string;
          category: string;
          quantity: number;
          unit: string | null;
          is_checked: boolean;
          priority: number;
          suggested_by: string | null;
          notes: string | null;
          price_comparison: Record<string, any> | null;
          filters: string[];
          added_by: string | null;
          checked_by: string | null;
          checked_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['shopping_items']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['shopping_items']['Insert']>;
      };
      recipes: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          image_url: string | null;
          prep_time: number;
          cook_time: number;
          servings: number;
          difficulty: 'facile' | 'media' | 'difficile';
          category: string;
          cuisine_type: string | null;
          ingredients: Array<{ name: string; quantity: number; unit: string }>;
          steps: Array<{ order: number; description: string; timer_minutes?: number }>;
          nutritional_info: Record<string, any> | null;
          tags: string[];
          seasonal_months: number[];
          is_ai_generated: boolean;
          is_public: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['recipes']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['recipes']['Insert']>;
      };
    };
  };
};
