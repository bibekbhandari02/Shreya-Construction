const mongoose = require('mongoose');
const dns = require('dns');

// Override DNS to use Google's public resolvers — fixes SRV lookup issues
// on networks where the system DNS doesn't support SRV records properly
dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);

/**
 * Connect to MongoDB using Mongoose
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
