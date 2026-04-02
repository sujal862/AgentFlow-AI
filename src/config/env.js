const dotenv = require('dotenv');
dotenv.config();

const config = {
  PORT: process.env.PORT || 3000,
  TELEGRAM_TOKEN: process.env.TELEGRAM_TOKEN,
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  SUPABASE_URL: process.env.SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
};

// Basic environment variable validation
const requiredEnvVars = ['TELEGRAM_TOKEN', 'OPENAI_API_KEY', 'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY'];
requiredEnvVars.forEach((envVar) => {
  if (!config[envVar]) {
    console.warn(`[WARNING] Missing environment variable: ${envVar}`);
  }
});

module.exports = config;
