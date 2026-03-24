const { createRequire } = require('module');
const serviceRequire = createRequire(require.main.filename);
const { createClient } = serviceRequire('@supabase/supabase-js');

let supabase = null;

function getSupabase() {
  if (!supabase) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_KEY;

    if (!url || !key) {
      throw new Error('SUPABASE_URL and SUPABASE_KEY must be set in environment variables');
    }

    supabase = createClient(url, key);
  }
  return supabase;
}

module.exports = { getSupabase };
