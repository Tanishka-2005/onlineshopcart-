import { store } from '../app.js';

export default async function renderCart() {
  const wrap = document.createElement('div');
  wrap.className = 'container';
  wrap.innerHTML = `
    <div class="card">
      <h2>Your Cart</h2>
      <div id="cart" class="cart-list"></div>
      <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center">
        <div class="small" id="total">Total: ₹ 0.00</div>
        <div>
          <button id="clear" class="btn" style="background:transparent;border:1px solid rgba(255,255,255,0.04);color:var(--muted)">Clear</button>
          <a data-link class="btn" href="/checkout">Checkout</a>
        </div>
      </div>
    </div>
  `;
  const list = wrap.querySelector('#cart');
  const totalEl = wrap.querySelector('#total');

  function renderItems() {
    list.innerHTML = '';
    const items = store.state.cart;
    if (!items.length) {
      list.innerHTML = `<div class="small">Your cart is empty. <a data-link href="/products">Shop now</a></div>`;
      totalEl.textContent = 'Total: ₹ 0.00';
      return;
    }
    let total = 0;
    items.forEach(it => {
      total += it.qty * it.price;
      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `
        <div style="display:flex;gap:12px;align-items:center">
          <img src="${it.img}" alt="${it.name}" width="84" height="64" style="border-radius:8px;object-fit:cover" />
          <div>
            <div style="font-weight:600">${it.name}</div>
            <div class="small">₹ ${it.price.toFixed(2)}</div>
          </div>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <input type="number" min="1" value="${it.qty}" data-id="${it.id}" class="input" style="width:72px" />
          <button class="btn remove" data-id="${it.id}" style="background:transparent;border:1px solid rgba(255,255,255,0.04);color:var(--muted)">Remove</button>
        </div>
      `;
      row.querySelector('input').addEventListener('change', (e) => {
        const val = parseInt(e.target.value || '1', 10);
        store.updateQty(it.id, val);
        renderItems();
      });
      row.querySelector('.remove').addEventListener('click', () => {
        store.remove(it.id);
        renderItems();
      });
      list.appendChild(row);
    });
    totalEl.textContent = `Total: ₹ ${total.toFixed(2)}`;
  }

  wrap.querySelector('#clear').addEventListener('click', () => {
    store.clear();
    renderItems();
  });

  renderItems();
  return wrap;
}
