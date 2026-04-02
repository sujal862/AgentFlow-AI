const { generateAIResponse } = require('../services/aiService');
const { logMessage, getChatHistory } = require('../services/dbService');
const { sendMessage } = require('../services/telegramService');

// webhook : just handles all the incoming msg from telegram and send ai response
const handleWebhook = async (req, res) => {
  // Telegram sends the message object inside the req.body
  const { message } = req.body;

  // sends success response to Telegram API immediately so it doesn't retry
  res.sendStatus(200);

  if (!message || !message.text) {
    return; // ignore messages without text
  }

  const chatId = message.chat.id;
  const userId = message.from.id;
  const userText = message.text;

  try {
    // Log the user incoming message instantly
    await logMessage(chatId, userId, userText, 'user');
    
    // Fetch the last 5 messages for Memory(context)
    const chatHistory = await getChatHistory(chatId, 5);

    // gets AI Response(agentic tool calling and memory)
    let aiResponse;
    try {
      aiResponse = await generateAIResponse(chatHistory, userText);
    } catch (err) {
      aiResponse = "Oops! I encountered an error while generating a response. Please try again later.";
    }

    // sends the message back to the user on Telegram
    await sendMessage(chatId, aiResponse);

    // Log the AIs interaction in the database (Supabase)
    await logMessage(chatId, userId, aiResponse, 'assistant');
  } catch (error) {
    console.error('[Error] Processing Webhook Action:', error.message);
  }
};

module.exports = { handleWebhook };
