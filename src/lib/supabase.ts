import { createClient } from '@supabase/supabase-js';
import { toast } from 'sonner';

// Initialize Supabase only if we have environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Create client conditionally so it doesn't crash if keys are missing
export const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

// Mock function for demo purposes if no connection
export const subscribeToNewsletter = async (email: string) => {
  // 1. Toast for visual feedback immediately
  toast.promise(
    new Promise(async (resolve, reject) => {
      // Simulate network request
      await new Promise((r) => setTimeout(r, 1000));
      
      if (!supabase) {
        // If keys aren't set up yet, we'll fake the success for the UI
        resolve('Saved to Supabase leads table (Mock)');
        return;
      }

      // If Supabase is connected, do the real insert
      const { error } = await supabase
        .from('leads')
        .insert([{ email, created_at: new Date() }]);

      if (error) {
        console.error("Supabase Error:", error);
        if (error.code === '42P01' || error.message?.includes('Not Found') || error.details?.includes('Not Found')) {
          reject(new Error("Supabase table 'leads' does not exist. Please run the SQL setup script."));
        } else {
          reject(new Error(error.message || "Failed to save to database."));
        }
      }
      else resolve('Saved to Supabase leads table!');
    }),
    {
      loading: 'Writing to PostgreSQL database...',
      success: (data) => `Success! ${data}`,
      error: (err) => `Error: ${err.message || 'Error saving to database.'}`,
    }
  );
};
