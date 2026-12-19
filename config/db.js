const mongoose = require('mongoose');

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    console.error('ERROR: MONGODB_URI environment variable is not set');
    console.error('Please set MONGODB_URI in Render dashboard environment variables');
    process.exit(1);
  }

  // Ensure database name is in the connection string
  let uri = process.env.MONGODB_URI;
  if (!uri.includes('/forwarder_db') && !uri.includes('?')) {
    uri = uri.replace('mongodb.net', 'mongodb.net/forwarder_db');
  } else if (!uri.includes('/forwarder_db') && uri.includes('?')) {
    uri = uri.replace('?', '/forwarder_db?');
  }

  console.log('Connecting to MongoDB with URI:', uri.replace(/:[^:]+@/, ':****@'));

  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
