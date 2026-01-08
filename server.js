require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const chatRoutes = require("./routes/chatRoutes");
const webhookRoutes = require("./routes/webhookRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

connectDB();

/* API ROUTES */
app.use("/api/chat", chatRoutes);
app.use("/api/admin", adminRoutes);
app.use("/webhook", webhookRoutes);

app.get("/", (req, res) => {
  res.send("WhatsApp Gemini 2.5 Bot Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
