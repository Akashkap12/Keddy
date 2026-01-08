const { getAIResponse } = require("../services/aiService");

exports.handleChat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ reply: "Message is required" });
    }

    const reply = await getAIResponse(message);
    res.json({ reply });

  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({
      reply: "Sorry, I'm having trouble reaching the AI service right now."
    });
  }
};
