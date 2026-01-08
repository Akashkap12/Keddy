// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || process.env.MONGODB_URL;
    if (!uri) {
      console.warn('No MONGODB_URI set in .env — skipping DB connect.');
      return;
    }
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message || err);
    // do not crash app on DB error — up to you
  }
};

module.exports = connectDB;
