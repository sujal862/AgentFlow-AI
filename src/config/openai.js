const { OpenAI } = require('openai');
const config = require('./env');

let openai;

if (config.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: config.OPENAI_API_KEY,
  });
} else {
  console.warn('[WARNING] OpenAI API key missing, AI functionality disabled.');
}

module.exports = openai;
