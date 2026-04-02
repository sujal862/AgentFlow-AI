const { createClient } = require('@supabase/supabase-js');
const config = require('./env');

let supabase;

if (config.SUPABASE_URL && config.SUPABASE_SERVICE_ROLE_KEY) {
  supabase = createClient(config.SUPABASE_URL, config.SUPABASE_SERVICE_ROLE_KEY);
} else {
  console.warn('[WARNING] Supabase credentials missing, database functionality disabled.');
}

module.exports = supabase;
