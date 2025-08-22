const grid = document.getElementById('grid');
const cartBadge = document.getElementById('cartCount');
document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());

function getCart() { return JSON.parse(localStorage.getItem('cart') || '[]'); }
function setCart(c) { localStorage.setItem('cart', JSON.stringify(c)); updateCartBadge(); }
function updateCartBadge() {
  if (cartBadge) cartBadge.textContent = getCart().reduce((n, i) => n + i.quantity, 0);
}

async function load() {
  const res = await fetch('/api/products');
  const items = await res.json();
  grid.innerHTML = items.map(p => `
    <div class="card">
      <img src="${p.image || '/images/tshirt.jpg'}" alt="${p.title}" />
      <h4>${p.title}</h4>
      <div class="flex"><strong>${p.price} ৳</strong><span class="badge">${p.category||'general'}</span></div>
      <div class="flex">
        <a class="btn" href="/product.html?id=${p._id}">Details</a>
        <button class="btn primary" data-id="${p._id}">Add to Cart</button>
      </div>
    </div>
  `).join('');
  grid.addEventListener('click', e => {
    if (e.target.matches('button[data-id]')) {
      const id = e.target.getAttribute('data-id');
      const p = items.find(x => x._id === id);
      const cart = getCart();
      const existing = cart.find(x => x._id === id);
      if (existing) existing.quantity += 1; else cart.push({ _id: id, title: p.title, price: p.price, quantity: 1 });
      setCart(cart);
      alert('Added to cart');
    }
  });
  updateCartBadge();
}
load();
