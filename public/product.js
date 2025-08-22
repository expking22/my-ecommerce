const params = new URLSearchParams(location.search);
const id = params.get('id');
const container = document.getElementById('productContainer');
const cartBadge = document.getElementById('cartCount');

function getCart() { return JSON.parse(localStorage.getItem('cart') || '[]'); }
function setCart(c) { localStorage.setItem('cart', JSON.stringify(c)); updateCartBadge(); }
function updateCartBadge() {
  if (cartBadge) cartBadge.textContent = getCart().reduce((n, i) => n + i.quantity, 0);
}

async function load() {
  const res = await fetch('/api/products/' + id);
  const p = await res.json();
  container.innerHTML = `
    <div class="card">
      <img src="${p.image || '/images/tshirt.jpg'}" alt="${p.title}" />
      <h2>${p.title}</h2>
      <p>${p.description || ''}</p>
      <p><strong>${p.price} ৳</strong> • Stock: ${p.stock}</p>
      <button class="btn primary" id="add">Add to Cart</button>
    </div>`;
  document.getElementById('add').onclick = () => {
    const cart = getCart();
    const existing = cart.find(x => x._id === p._id);
    if (existing) existing.quantity += 1; else cart.push({ _id: p._id, title: p.title, price: p.price, quantity: 1 });
    setCart(cart);
    alert('Added to cart');
  };
  updateCartBadge();
}
load();
