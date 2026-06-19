require('dotenv').config();
const connectDB = require('./config/db');
const { seedProductsOnly } = require('./config/seedData');

const run = async () => {
  try {
    await connectDB();
    await seedProductsOnly();
    process.exit(0);
  } catch (error) {
    console.error('Seed products error:', error.message);
    process.exit(1);
  }
};

run();
