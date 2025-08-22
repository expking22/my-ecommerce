const loginForm = document.getElementById('loginForm');
const loginSection = document.getElementById('loginSection');
const adminSection = document.getElementById('adminSection');
const loginMsg = document.getElementById('loginMsg');
const createForm = document.getElementById('createForm');
const productList = document.getElementById('productList');
const ordersDiv = document.getElementById('orders');

let token = localStorage.getItem('admin_token') || '';

function showAdmin() {
  loginSection.style.display = 'none';
  adminSection.style.display = 'block';
  loadProducts();
  loadOrders();
}
function showLogin() {
  loginSection.style.display = 'block';
  adminSection.style.display = 'none';
}

if (token) showAdmin(); else showLogin();

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(loginForm).entries());
  const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: data.password }) });
  if (!res.ok) { loginMsg.textContent = 'Login failed'; return; }
  const out = await res.json();
  token = out.token;
  localStorage.setItem('admin_token', token);
  showAdmin();
});

async function loadProducts() {
  const res = await fetch('/api/products');
  const items = await res.json();
  productList.innerHTML = items.map(p => `
    <div class="card">
      <img src="${p.image || '/images/tshirt.jpg'}" alt="${p.title}" />
      <h4>${p.title}</h4>
      <div>${p.price} ৳ | Stock: ${p.stock}</div>
      <div class="flex">
        <button class="btn" data-edit="${p._id}">Edit</button>
        <button class="btn" data-delete="${p._id}">Delete</button>
      </div>
    </div>
  `).join('');

  productList.onclick = async (e) => {
    if (e.target.dataset.delete) {
      const id = e.target.dataset.delete;
      if (!confirm('Delete this product?')) return;
      await fetch('/api/products/' + id, { method: 'DELETE', headers: { Authorization: 'Bearer ' + token } });
      loadProducts();
    }
    if (e.target.dataset.edit) {
      const id = e.target.dataset.edit;
      const price = prompt('New price?');
      if (!price) return;
      await fetch('/api/products/' + id, { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify({ price: Number(price) }) });
      loadProducts();
    }
  };
}

createForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(createForm).entries());
  const payload = { ...data, price: Number(data.price), stock: Number(data.stock) };
  const res = await fetch('/api/products', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(payload) });
  if (!res.ok) { alert('Create failed'); return; }
  createForm.reset();
  loadProducts();
});

async function loadOrders() {
  const res = await fetch('/api/orders', { headers: { Authorization: 'Bearer ' + token } });
  const items = await res.json();
  ordersDiv.innerHTML = items.map(o => `
    <div class="card">
      <div><strong>Order:</strong> ${o._id}</div>
      <div><strong>Total:</strong> ${o.totalAmount} ৳</div>
      <div><strong>Payment:</strong> ${o.payment.method} (${o.payment.status})</div>
      <div><strong>Customer:</strong> ${o.customer.name}, ${o.customer.phone}</div>
      <div>${o.items.map(i => i.title + ' × ' + i.quantity).join(', ')}</div>
    </div>
  `).join('');
}
