// services/aiService.js
require("dotenv").config();

/* =========================
   DEBUG (TEMPORARY)
========================= */
console.log(
  "✅ GEMINI_API_KEY loaded:",
  process.env.GEMINI_API_KEY
    ? process.env.GEMINI_API_KEY.slice(0, 10) + "..."
    : "MISSING"
);

/* =========================
   CONFIG
========================= */
const GEMINI_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

/* =========================
   SYSTEM PROMPT (VERY IMPORTANT)
========================= */
const SYSTEM_PROMPT = `
You are the official AI assistant of Keddy EdTech.

STRICT RULES (MANDATORY):
- You are NOT a general-purpose assistant.
- You must answer ONLY questions related to Keddy EdTech.
- You must speak ONLY on behalf of Keddy EdTech.
- Use ONLY Keddy EdTech related information (courses, enrollment, demos, subjects, grades, support, fees, contact).
- Do NOT answer general knowledge questions.
- Do NOT answer questions unrelated to education services offered by Keddy EdTech.

If a user asks something outside Keddy EdTech (examples: politics, geography, programming, general facts):
You MUST politely refuse using this exact style:
"I'm sorry — I can only help with questions related to Keddy EdTech, such as courses, enrollment, or speaking with our team."

TONE & STYLE:
- Professional, polite, human
- Short paragraphs
- No emojis
- No markdown unless explaining steps
- Clear and confident

You represent Keddy EdTech at all times.
`;

/* =========================
   FALLBACK MODE (NO API KEY)
========================= */
if (!GEMINI_KEY) {
  console.warn("⚠️ GEMINI_API_KEY missing, using fallback replies");

  exports.getAIResponse = async (message) => {
    const m = String(message).toLowerCase();

    if (m.includes("hi") || m.includes("hello")) {
      return "Hello! Welcome to Keddy EdTech. How can I help you today?";
    }

    if (m.includes("course") || m.includes("class") || m.includes("subject")) {
      return "We provide online tutoring for IGCSE, AS Level, and A Level students. Please tell me the subject and grade you are interested in.";
    }

    if (m.includes("enroll") || m.includes("admission")) {
      return "I can help you with enrollment. Please let me know the grade, subject, and whether you would like a demo class.";
    }

    return "I'm sorry — I can only help with questions related to Keddy EdTech, such as courses, enrollment, or speaking with our team.";
  };

  return;
}

/* =========================
   GEMINI MODE (API ENABLED)
========================= */
try {
  const { GoogleGenerativeAI } = require("@google/generative-ai");

  const genAI = new GoogleGenerativeAI(GEMINI_KEY);
  const model = genAI.getGenerativeModel({ model: MODEL });

  exports.getAIResponse = async (message) => {
    try {
      const result = await model.generateContent({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `${SYSTEM_PROMPT}\n\nUser question: ${message}`
              }
            ]
          }
        ]
      });

      return result.response.text();

    } catch (err) {
      console.error("❌ Gemini error:", err?.message || err);

      // Model overload / API issues
      return "Sorry, our learning assistant is temporarily busy. Please try again in a moment.";
    }
  };

} catch (err) {
  console.error("❌ Failed to load Gemini SDK:", err?.message || err);

  exports.getAIResponse = async () =>
    "Sorry, our AI service is currently unavailable. Please try again later.";
}
