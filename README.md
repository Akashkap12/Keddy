# Keddy EdTech WhatsApp AI Chatbot - Full PDF Implementation (Demo)

This project implements core items from the Keddy EdTech requirements document (WhatsApp AI Chatbot). It includes:
- Node.js + Express backend
- MongoDB data models (Conversations, FAQs, Courses)
- Admin API for basic dashboard and FAQ CRUD
- Webhook endpoint for WhatsApp (placeholder)
- Gemini 2.5 server-side integration with a Keddy EdTech system prompt
- Rule-based escalation detection for payments/complaints/human requests
- Simple frontend demo (chat + admin)

**Important:** To fully go live with WhatsApp, you must configure a WhatsApp Business API provider (Meta Cloud API or Twilio) and add provider credentials. This demo stores conversations in MongoDB and shows how to process webhooks.

See `.env.example` for required environment variables.

## WhatsApp Auto-Reply (NEW)

This project now supports **automatic AI replies on WhatsApp** using Meta WhatsApp Cloud API.

Flow:
1. User sends a message to your WhatsApp number.
2. Meta sends the message to `/webhook/whatsapp`.
3. Server sends message to Gemini 2.5.
4. AI reply is sent back to the user on WhatsApp.

Required `.env` values:
```env
WHATSAPP_API_URL=https://graph.facebook.com/v19.0/PHONE_NUMBER_ID/messages
WHATSAPP_API_TOKEN=YOUR_PERMANENT_META_TOKEN
WHATSAPP_VERIFY_TOKEN=ANY_RANDOM_STRING
```

You must expose your server publicly (ngrok / deploy) for WhatsApp webhooks.
