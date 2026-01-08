const mongoose = require("mongoose");

const ConversationSchema = new mongoose.Schema({
  whatsappId: String,
  messages: [
    {
      sender: String,
      text: String,
      time: { type: Date, default: Date.now }
    }
  ]
});

module.exports = mongoose.model("Conversation", ConversationSchema);
