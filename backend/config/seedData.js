const Product = require('../models/Product');
const User = require('../models/User');
const mockProducts = require('../data/mockProducts');

const MIN_PRODUCT_COUNT = 20;

const seedDatabase = async () => {
  await Product.deleteMany({});
  await User.deleteMany({ email: { $in: ['admin@quickcart.com', 'user@quickcart.com'] } });

  await Product.insertMany(mockProducts);

  await User.create({
    name: 'Admin User',
    email: 'admin@quickcart.com',
    password: 'admin123',
    isAdmin: true,
  });

  await User.create({
    name: 'Demo User',
    email: 'user@quickcart.com',
    password: 'user123',
  });

  console.log(`Loaded ${mockProducts.length} premium products`);
  console.log('Sample data loaded:');
  console.log('  Admin: admin@quickcart.com / admin123');
  console.log('  User:  user@quickcart.com / user123');
};

const seedProductsOnly = async () => {
  await Product.deleteMany({});
  await Product.insertMany(mockProducts);
  console.log(`Refreshed catalog with ${mockProducts.length} products`);
};

const seedIfEmpty = async () => {
  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    console.log('Database is empty — loading sample data...');
    await seedDatabase();
  } else if (productCount < MIN_PRODUCT_COUNT) {
    console.log(`Only ${productCount} products found — refreshing catalog...`);
    await seedProductsOnly();
  }
};

module.exports = { seedDatabase, seedProductsOnly, seedIfEmpty };
