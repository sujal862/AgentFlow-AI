const axios = require('axios');
const config = require('../config/env');

const TELEGRAM_API_URL = `https://api.telegram.org/bot${config.TELEGRAM_TOKEN}`;

// Sends message to user (chatId) through telegram
const sendMessage = async (chatId, text) => {
  try {
    const response = await axios.post(`${TELEGRAM_API_URL}/sendMessage`, {
      chat_id: chatId,
      text: text,
    });
    return response.data;
  } catch (error) {
    console.error('[Error] Failed to send Telegram message:', error.response?.data || error.message);
    throw new Error('Telegram send message failed.');
  }
};

const setWebhook = async (url) => {
  try {
    // says telegram that whenever any message comes from user just send it to this url
    const response = await axios.post(`${TELEGRAM_API_URL}/setWebhook`, {
      url: url, // ngrok url link
    });
    console.log('[Webhook] Configuration output:', response.data);
    return response.data;
  } catch (error) {
    console.error('[Error] Failed to set Webhook:', error.response?.data || error.message);
    throw new Error('Webhook setup failed.');
  }
};

module.exports = { sendMessage, setWebhook };
