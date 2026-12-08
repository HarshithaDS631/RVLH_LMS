const mongoose = require('mongoose');

let isMongoConnected = false;

function connectDB(uri) {
  const isLocalUri = !uri || uri.includes('127.0.0.1') || uri.includes('localhost');
  if (process.env.VERCEL && isLocalUri) {
    isMongoConnected = false;
    console.warn('⚠️ Vercel environment without remote MONGO_URI (using in-memory fallback)');
    return Promise.resolve();
  }
  return mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 })
    .then(() => {
      isMongoConnected = true;
      console.log('🍃 Connected to MongoDB successfully at:', uri);
    })
    .catch((err) => {
      isMongoConnected = false;
      console.warn('⚠️ MongoDB connection error (using in-memory fallback):', err.message);
    });
}

function getMongoStatus() {
  return isMongoConnected;
}

module.exports = { connectDB, getMongoStatus };
