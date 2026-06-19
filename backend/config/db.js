const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let memoryServer = null;

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI;

    if (process.env.USE_MEMORY_DB === 'true') {
      console.log('Starting in-memory MongoDB (first run may take a few minutes to download)...');
      memoryServer = await MongoMemoryServer.create({
        binary: { version: '7.0.14' },
      });
      uri = memoryServer.getUri('quickcart');
      console.log('In-memory MongoDB ready — no local installation needed');
    }

    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('\n========================================');
    console.error('DATABASE CONNECTION FAILED');
    console.error('========================================');
    console.error(`Error: ${error.message}\n`);
    console.error('MongoDB is not running. Fix options:');
    console.error('  1. Install MongoDB:  winget install MongoDB.Server');
    console.error('  2. Use Docker:       docker compose up -d  (requires Docker Desktop)');
    console.error('  3. Memory mode:      Set USE_MEMORY_DB=true in backend/.env');
    console.error('========================================\n');
    process.exit(1);
  }
};

module.exports = connectDB;
