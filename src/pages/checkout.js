import { store } from '../app.js';

export default async function renderCheckout() {
  const wrap = document.createElement('div');
  wrap.className = 'container';
  const total = store.state.cart.reduce((s, i) => s + i.qty * i.price, 0);
  wrap.innerHTML = `
    <div class="card">
      <h2>Checkout</h2>
      <div class="small">Total: ₹ ${total.toFixed(2)}</div>
      <form id="checkout" style="margin-top:12px;display:grid;gap:8px;max-width:560px">
        <input name="name" placeholder="Full name" required class="input"/>
        <input name="email" placeholder="Email" type="email" required class="input"/>
        <input name="address" placeholder="Address" required class="input"/>
        <div style="display:flex;gap:8px">
          <input name="city" placeholder="City" class="input" />
          <input name="zip" placeholder="ZIP" class="input" />
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="btn" type="submit">Place order</button>
          <a data-link class="btn" href="/cart" style="background:transparent;border:1px solid rgba(255,255,255,0.04);color:var(--muted)">Back to cart</a>
        </div>
      </form>
    </div>
  `;

  wrap.querySelector('#checkout').addEventListener('submit', (e) => {
    e.preventDefault();
    // For demo: basic client-side validation + mock success
    const data = Object.fromEntries(new FormData(e.target).entries());
    if (!data.name || !data.email) return alert('Please fill required fields');
    // emulate order placed
    alert(`Thanks ${data.name}! Order placed for ₹ ${total.toFixed(2)} (demo).`);
    store.clear();
    location.href = '/';
  });

  return wrap;
}
