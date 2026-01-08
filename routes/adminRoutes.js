const express = require('express');
const router = express.Router();
const FAQ = require('../models/FAQ');
const Conversation = require('../models/Conversation');
const { Parser } = require('json2csv');

// simple dashboard summary
router.get('/dashboard', async (req, res) => {
  try {
    const total = await Conversation.countDocuments();
    const escalated = await Conversation.countDocuments({ escalated: true });
    res.json({ totalConversations: total, escalatedConversations: escalated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// FAQs CRUD (basic)
router.get('/faqs', async (req, res) => {
  const faqs = await FAQ.find().sort({createdAt:-1});
  res.json(faqs);
});

router.post('/faqs', async (req, res) => {
  const { question, answer, tags } = req.body;
  const faq = await FAQ.create({ question, answer, tags });
  res.json(faq);
});

router.put('/faqs/:id', async (req, res) => {
  const faq = await FAQ.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(faq);
});

router.delete('/faqs/:id', async (req, res) => {
  await FAQ.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// export conversations CSV
router.get('/export/conversations', async (req, res) => {
  try {
    const conversations = await Conversation.find().lean();
    const rows = conversations.map(c => ({
      id: c._id,
      whatsappId: c.whatsappId || '',
      messages: c.messages.map(m=>m.sender+': '+m.text).join(' || '),
      escalated: c.escalated,
      createdAt: c.createdAt
    }));
    const parser = new Parser();
    const csv = parser.parse(rows);
    res.header('Content-Type','text/csv');
    res.attachment('conversations.csv');
    return res.send(csv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
