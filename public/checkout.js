const cartBadge = document.getElementById('cartCount');
function getCart() { return JSON.parse(localStorage.getItem('cart') || '[]'); }
function setCart(c) { localStorage.setItem('cart', JSON.stringify(c)); updateCartBadge(); }
function updateCartBadge() {
  if (cartBadge) cartBadge.textContent = getCart().reduce((n, i) => n + i.quantity, 0);
}
function renderCart() {
  const wrap = document.getElementById('cartItems');
  const items = getCart();
  const total = items.reduce((s,i)=> s + i.price * i.quantity, 0);
  wrap.innerHTML = items.map(i => \`
    <div class="card flex" style="justify-content:space-between;">
      <div>${i.title} × ${i.quantity}</div>
      <div><strong>${i.price * i.quantity} ৳</strong></div>
    </div>\`).join('') + \`
    <h3>Total: ${total} ৳</h3>
  \`;
}
renderCart(); updateCartBadge();

document.getElementById('checkoutForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  const items = getCart();
  if (!items.length) { alert('Your cart is empty'); return; }
  const totalAmount = items.reduce((s,i)=> s + i.price * i.quantity, 0);
  const payload = {
    items,
    totalAmount,
    customer: {
      name: data.name, email: data.email, phone: data.phone, address: data.address, city: data.city, country: data.country, postalCode: data.postalCode
    },
    payment: { method: data.paymentMethod, status: 'pending' }
  };
  const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const out = await res.json();
  document.getElementById('result').textContent = 'Order placed! Order ID: ' + out._id;
  setCart([]);
  renderCart(); updateCartBadge();
});
