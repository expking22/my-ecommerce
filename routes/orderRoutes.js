import { Router } from 'express';
import Order from '../models/Order.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

// Create order (public)
router.post('/', async (req, res) => {
  const order = await Order.create(req.body);
  res.status(201).json(order);
});

// Admin: list orders
router.get('/', requireAdmin, async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

export default router;
