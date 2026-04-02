const express = require('express');
const config = require('./src/config/env');
const { handleWebhook } = require('./src/controllers/webhookController');
const { setWebhook } = require('./src/services/telegramService');

const app = express();
app.use(express.json());

// Main webhook route
app.post('/webhook', handleWebhook);

// Health check endpoint
app.get('/', (req, res) => {
  res.status(200).send('Bot is running properly.');
});

app.use((req, res, next) => {
  res.setHeader('ngrok-skip-browser-warning', 'true');
  next();
})

// Setup function to initialize Webhook URL with Telegram (run this cmd in terminal)
// curl -X POST http://localhost:3000/setup \
//   -H "Content-Type: application/json" \
//   -d "{\"url\": \"https://<YOUR_NGROK_URL>\"}"

app.post('/setup', async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).send({ error: 'Please provide the external URL for standard webhook binding' });
  }

  try {
    const webhookUrl = `${url}/webhook`;
    const response = await setWebhook(webhookUrl);
    res.status(200).send(response);
  } catch (error) {
    res.status(500).send({ error: 'Failed to configure webhooks' });
  }
});


const PORT = config.PORT;
app.listen(PORT, () => {
  console.log(`Server is running heavily on port ${PORT}`);
  console.log(`Make sure to expose this port via ngrok and send your custom URL to POST /setup.`);
});
