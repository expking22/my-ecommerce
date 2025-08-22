import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = Router();

// Very simple admin login (no database user). Uses ADMIN_PASSWORD from env.
router.post('/login', async (req, res) => {
  try {
    const { password } = req.body;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
    if (!ADMIN_PASSWORD) return res.status(500).json({ message: 'Server misconfigured: ADMIN_PASSWORD missing' });

    // Compare plain password (for simplicity). You can switch to hashed if you like.
    const ok = password && password === ADMIN_PASSWORD;
    if (!ok) return res.status(401).json({ message: 'Invalid password' });

    const token = jwt.sign({ role: 'admin' }, process.env.ADMIN_JWT_SECRET, { expiresIn: '2d' });
    res.json({ token });
  } catch (e) {
    res.status(500).json({ message: 'Login error' });
  }
});

export default router;
