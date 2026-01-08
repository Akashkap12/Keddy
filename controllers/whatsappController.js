const axios = require("axios");
const Conversation = require("../models/Conversation");
const { getAIReply } = require("../services/aiService");

exports.verifyWebhook = (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
};

exports.receiveMessage = async (req, res) => {
  try {
    const message =
      req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

    if (!message) return res.sendStatus(200);

    const from = message.from;
    const text = message.text.body;

    let convo = await Conversation.findOne({ whatsappId: from });
    if (!convo) convo = await Conversation.create({ whatsappId: from });

    convo.messages.push({ sender: "user", text });

    const reply = await getAIReply(text);

    convo.messages.push({ sender: "bot", text: reply });
    await convo.save();

    await axios.post(
      process.env.WHATSAPP_API_URL,
      {
        messaging_product: "whatsapp",
        to: from,
        text: { body: reply }
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_API_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.sendStatus(200);
  } catch (err) {
    console.error("Webhook error:", err.message);
    res.sendStatus(500);
  }
};
