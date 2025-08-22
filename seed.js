import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from './models/Product.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecomm_starter';

async function run() {
  await mongoose.connect(MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany([
    { title: 'Sample T-Shirt', description: 'Soft cotton tee', price: 599, stock: 50, image: '/images/tshirt.jpg', category: 'apparel' },
    { title: 'Coffee Mug', description: 'Ceramic mug 350ml', price: 299, stock: 100, image: '/images/mug.jpg', category: 'home' },
    { title: 'USB-C Cable', description: '1m fast charge', price: 199, stock: 200, image: '/images/cable.jpg', category: 'electronics' }
  ]);
  console.log('Seeded demo products ✔');
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
