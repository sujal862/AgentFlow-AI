const openai = require('../config/openai');
const { priceEstimatorToolDef, generatePriceEstimate } = require('../tools/priceEstimator');

const generateAIResponse = async (chatHistory, userMessage) => {
  if (!openai) {
    throw new Error('OpenAI client is not initialized.');
  }

  try {
    const messages = [
      { role: 'system', content: 'You are a helpful and concise AI assistant.' },
      ...chatHistory,
      { role: 'user', content: userMessage }
    ];

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: messages,
      tools: [priceEstimatorToolDef],
      tool_choice: 'auto',
      max_tokens: 500,
    });

    const responseMessage = response.choices[0].message;

    // Check if AI decided to call a tool
    if (responseMessage.tool_calls) {
      const toolCall = responseMessage.tool_calls[0];
      if (toolCall.function.name === 'generatePriceEstimate') {
        const args = JSON.parse(toolCall.function.arguments);
        
        // Execute the tool
        const estimateResult = generatePriceEstimate(args.item, args.quantity);
        
        // Pass tool result back to AI
        messages.push(responseMessage);
        messages.push({
          role: 'tool',
          tool_call_id: toolCall.id,
          name: toolCall.function.name,
          content: JSON.stringify(estimateResult),
        });

        // Let AI format the final response
        const secondResponse = await openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: messages,
          max_tokens: 500,
        });

        return secondResponse.choices[0].message.content;
      }
    }

    return responseMessage.content;
  } catch (error) {
    console.error('[Error] OpenAI generation failed:', error.message);
    throw new Error('Failed to generate AI response');
  }
};

module.exports = { generateAIResponse };
