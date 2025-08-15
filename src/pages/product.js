import data from '../data/products.js';
import { store } from '../app.js';

export default async function renderProduct(id) {
  const prod = data.find(p => p.id === id);
  const wrap = document.createElement('div');
  wrap.className = 'container';
  if (!prod) {
    wrap.innerHTML = `<div class="card"><p>Product not found.</p><a data-link href="/products">Back to products</a></div>`;
    return wrap;
  }

  wrap.innerHTML = `
    <div class="card" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
      <div>
        <img src="${prod.img}" alt="${prod.name}" loading="lazy" style="width:100%;border-radius:10px" />
      </div>
      <div>
        <h2>${prod.name}</h2>
        <p class="small">${prod.desc}</p>
        <p style="font-weight:700;font-size:1.2rem">₹ ${prod.price.toFixed(2)}</p>
        <div style="margin-top:12px" class="controls">
          <button id="addBtn" class="btn">Add to cart</button>
          <a data-link class="btn" href="/cart" style="background:transparent;border:1px solid rgba(255,255,255,0.04);color:var(--muted)">Go to cart</a>
        </div>
      </div>
    </div>
  `;
  wrap.querySelector('#addBtn').addEventListener('click', () => {
    store.add(prod);
    alert(`${prod.name} added`);
  });
  return wrap;
}
