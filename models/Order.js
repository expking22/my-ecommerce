import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    title: String,
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  customer: {
    name: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    country: String,
    postalCode: String
  },
  payment: {
    method: { type: String, enum: ['COD', 'Manual-bKash', 'StripeSandbox'], default: 'COD' },
    status: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
    transactionId: { type: String, default: '' }
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Order', orderSchema);
