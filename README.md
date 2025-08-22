# E-Comm Starter — 100% Free & Self-Hosted

This is a minimal e-commerce starter you can run on your own computer (no paid hosting).
Tech: Node.js + Express + MongoDB + Vanilla JS (no frameworks).

## Features
- Product catalog (CRUD via Admin)
- Cart (localStorage)
- Checkout -> create Order (COD or Manual bKash)
- Simple Admin login (env password, JWT)
- Works offline on LAN, or public via port-forwarding or Cloudflare Tunnel
- Free HTTPS via Let's Encrypt (if using Nginx/Apache) or Cloudflare

## 1) Prerequisites (All Free)
- Node.js 18+ : https://nodejs.org/
- MongoDB Community Server: https://www.mongodb.com/try/download/community
- Git (optional)

## 2) Install & Run
```bash
npm install
cp .env.example .env
# edit .env -> set ADMIN_PASSWORD and ADMIN_JWT_SECRET
# start MongoDB service (ensure it's running)
npm run seed      # add demo products
npm run dev
# visit http://localhost:3000
```

## 3) Admin Login
- Open http://localhost:3000/admin.html
- Password is ADMIN_PASSWORD from your `.env`

## 4) Make it Public (Free)
### Option A: Router Port Forwarding
- Forward ports 80 and 443 to this machine (static IP recommended or use Dynamic DNS).
- Point your domain A record to your public IP.
- Use Nginx reverse proxy + Certbot for HTTPS.

### Option B: Cloudflare (Recommended, Free)
- Create a free Cloudflare account, add your domain (no cost).
- Point your domain's nameservers to Cloudflare.
- Install Cloudflare Tunnel on your server and run a tunnel to `http://localhost:3000`.
  Cloudflare gives you a public hostname under your domain, with HTTPS handled automatically.
  Docs: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/

## 5) Payments (Free to integrate / Sandbox)
- COD works out of the box.
- Manual bKash: After order placed, you can show your personal bKash number on the "Thank you" page and confirm manually.
- For full automation, integrate SSLCommerz or Stripe (sandbox keys free). Add your keys in `.env` and extend `/api/orders` to create a payment session.

## 6) Production Hardening Checklist
- Run with a reverse proxy (Nginx) and auto-restart (pm2 or systemd).
- Use a strong ADMIN_PASSWORD and ADMIN_JWT_SECRET.
- Validate request bodies (e.g., with zod/joi) and rate-limit sensitive routes.
- Backup your MongoDB regularly.
- Keep your server on 24/7 with stable internet.

## 7) Project Structure
```
server.js
models/
  Product.js
  Order.js
routes/
  productRoutes.js
  orderRoutes.js
  adminRoutes.js
public/
  index.html product.html checkout.html admin.html
  app.js product.js checkout.js admin.js
  styles.css images/
.env.example
seed.js
```

## Notes
- This starter is intentionally simple so you can learn and extend.
- Add categories, search, pagination, image uploads, etc. as next steps.
```
