const mongoose = require('mongoose');

const testConnection = async () => {
  const uri = 'mongodb+srv://prasanthkumartera_db_user:VwUlBKW6Jx47cD66@cluster0.im2fcm0.mongodb.net/forwarder_db?appName=Cluster0';
  
  console.log('Testing MongoDB connection...');
  console.log('Connection string:', uri.replace(/:[^:]+@/, ':****@'));
  
  try {
    await mongoose.connect(uri);
    console.log('✅ MongoDB Connection Successful!');
    console.log('Connected to:', mongoose.connection.name);
    console.log('Host:', mongoose.connection.host);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ MongoDB Connection Failed!');
    console.error('Error:', error.message);
    process.exit(1);
  }
};

testConnection();
