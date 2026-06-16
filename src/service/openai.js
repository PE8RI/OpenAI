const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function getAIResponse(message) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: message,
      },
    ],
    max_tokens: 100,
  });

  return response.choices[0].message.content;
}

module.exports = { getAIResponse };