import data from '../data/products.js';
import { store } from '../app.js';

export default async function renderProducts() {
  const root = document.createElement('section');
  root.className = 'container';
  root.innerHTML = `
    <div class="card">
      <div class="search-bar">
        <input id="q" class="input" placeholder="Search products..." />
        <select id="filter" class="input">
          <option value="">All</option>
          <option value="under100">Under ₹100</option>
          <option value="100to200">₹100–₹200</option>
        </select>
        <div style="flex:1"></div>
        <button id="prefetch-btn" class="btn">Prefetch product page</button>
      </div>
      <div id="list" class="grid grid-3"></div>
    </div>
  `;

  const list = root.querySelector('#list');
  const q = root.querySelector('#q');
  const filter = root.querySelector('#filter');

  function renderList(items) {
    list.innerHTML = '';
    items.forEach(p => {
      const card = document.createElement('article');
      card.className = 'card product-card';
      card.innerHTML = `
        <div data-product-id="${p.id}" style="cursor:pointer">
          <img src="${p.img}" alt="${p.name}" loading="lazy" width="400" height="250" />
        </div>
        <div style="margin-top:8px">
          <div class="product-title">${p.name}</div>
          <div class="product-price">₹ ${p.price.toFixed(2)}</div>
          <div class="controls" style="margin-top:8px">
            <button class="btn add" data-id="${p.id}">Add</button>
            <a class="small" data-link href="/product/${p.id}">Details →</a>
          </div>
        </div>
      `;
      card.querySelector('.add').addEventListener('click', () => {
        store.add(p);
        alert(`${p.name} added to cart`);
      });
      list.appendChild(card);
    });
  }

  function applyFilters() {
    const term = q.value.trim().toLowerCase();
    const f = filter.value;
    let items = data.slice();
    if (term) items = items.filter(i => i.name.toLowerCase().includes(term) || (i.desc && i.desc.toLowerCase().includes(term)));
    if (f === 'under100') items = items.filter(i => i.price < 100);
    if (f === '100to200') items = items.filter(i => i.price >= 100 && i.price <= 200);
    renderList(items);
  }

  q.addEventListener('input', applyFilters);
  filter.addEventListener('change', applyFilters);

  root.querySelector('#prefetch-btn').addEventListener('click', () => {
    // prefetch product module
    import('./product.js');
    alert('Product page module prefetched (for demo).');
  });

  applyFilters();
  return root;
}
