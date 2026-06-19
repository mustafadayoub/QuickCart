require('dotenv').config();
const connectDB = require('./config/db');
const { seedDatabase } = require('./config/seedData');

const runSeed = async () => {
  try {
    await connectDB();
    await seedDatabase();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

runSeed();
