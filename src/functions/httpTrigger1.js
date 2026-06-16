const { app } = require("@azure/functions");
const { getAIResponse } = require("../service/openai");

app.http("httpTrigger1", {
  methods: ["GET"],
  authLevel: "anonymous",

  handler: async (request, context) => {
    const question = request.query.get("question");

    if (!question) {
      return {
        status: 400,
        body: "Please provide a question in the URL.",
      };
    }

    const answer = await getAIResponse(question);

    return {
      body: answer,
    };
  },
});