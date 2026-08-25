const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/lifecare';
    console.log(`Connecting to MongoDB at ${mongoUri}...`);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('✅ Connected to MongoDB database successfully.');
  } catch (err) {
    console.error('⚠️ MongoDB Connection Error:', err.message);
    console.log('Note: Ensure a MongoDB instance is running locally at mongodb://127.0.0.1:27017 or set MONGODB_URI.');
  }
};

module.exports = connectDB;

