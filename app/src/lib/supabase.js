import { createClient } from '@supabase/supabase-js'

// The one connection to our Supabase project (database + accounts).
// These two values are public: they are meant to be in the web page. The
// database's own rules (row level security) keep each person's todos private.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
