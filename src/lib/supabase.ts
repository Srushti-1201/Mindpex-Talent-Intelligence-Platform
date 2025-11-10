import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Auth helper functions
export const auth = {
  signUp: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    return { data, error };
  },

  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  getUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    return { user, error };
  },

  getSession: async () => {
    const { data: { session }, error } = await supabase.auth.getSession();
    return { session, error };
  },
};

// Database types
export interface Employee {
  id: number;
  age?: number;
  attrition?: string;
  business_travel?: string;
  daily_rate?: number;
  department?: string;
  distance_from_home?: number;
  education?: number;
  education_field?: string;
  employee_count?: number;
  employee_number?: number;
  environment_satisfaction?: number;
  gender?: string;
  hourly_rate?: number;
  job_involvement?: number;
  job_level?: number;
  job_role?: string;
  job_satisfaction?: number;
  marital_status?: string;
  monthly_income?: number;
  monthly_rate?: number;
  num_companies_worked?: number;
  over18?: string;
  overtime?: string;
  percent_salary_hike?: number;
  performance_rating?: number;
  relationship_satisfaction?: number;
  standard_hours?: number;
  stock_option_level?: number;
  total_working_years?: number;
  training_times_last_year?: number;
  work_life_balance?: number;
  years_at_company?: number;
  years_in_current_role?: number;
  years_since_last_promotion?: number;
  years_with_curr_manager?: number;
  created_at?: string;
  updated_at?: string;
}
