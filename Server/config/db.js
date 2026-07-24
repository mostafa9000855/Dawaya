const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://localhost:27017/dawaya_db';
    const conn = await mongoose.connect(connStr);
    console.log(`[Dawaya DB] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[Dawaya DB Warning] MongoDB Connection Failed: ${error.message}. Running in Mock Mode.`);
  }
};

module.exports = connectDB;
