import('./styles/styles.css'); // Vite will handle CSS import for dev/build
const routes = {
  '/': () => import('./pages/home.js'),
  '/products': () => import('./pages/products.js'),
  '/product': () => import('./pages/product.js'),
  '/cart': () => import('./pages/cart.js'),
  '/checkout': () => import('./pages/checkout.js'),
};

const app = document.getElementById('app');
const cartCountEl = document.getElementById('cart-count');
const cartLink = document.getElementById('cart-link');

export const store = {
  state: { cart: [] },
  save() { localStorage.setItem('oc-cart', JSON.stringify(this.state.cart)); updateCartUI(); },
  load() { this.state.cart = JSON.parse(localStorage.getItem('oc-cart') || '[]'); updateCartUI(); },
  add(item) {
    const found = this.state.cart.find(i => i.id === item.id);
    if (found) found.qty += 1; else this.state.cart.push({ ...item, qty: 1 });
    this.save();
  },
  remove(id) {
    this.state.cart = this.state.cart.filter(i => i.id !== id);
    this.save();
  },
  updateQty(id, qty) {
    const it = this.state.cart.find(i => i.id === id);
    if (it) it.qty = Math.max(1, qty);
    this.save();
  },
  clear() { this.state.cart = []; this.save(); }
};

function updateCartUI() {
  const n = store.state.cart.reduce((s, i) => s + i.qty, 0);
  cartCountEl.textContent = n;
}
store.load();

// basic client router
async function render() {
  const path = location.pathname;
  const [route, param] = (() => {
    if (path.startsWith('/product/')) return ['/product', path.split('/product/')[1]];
    return [path === '/' ? '/' : path, null];
  })();

  const loader = routes[route] || routes['/'];
  const module = await loader();
  app.innerHTML = '';
  const node = await module.default(param);
  app.appendChild(node);
  app.focus();
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-link], button[data-link]');
  if (!a) return;
  const href = a.getAttribute('href');
  if (href && href.startsWith('/')) {
    e.preventDefault();
    history.pushState({}, '', href);
    render();
  }
});

// product card links use dataset
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-product-id]');
  if (!el) return;
  const id = el.dataset.productId;
  const link = `/product/${id}`;
  history.pushState({}, '', link);
  render();
});

window.addEventListener('popstate', render);

// mobile menu
const mobileBtn = document.getElementById('mobile-menu-btn');
mobileBtn?.addEventListener('click', () => {
  const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
  mobileBtn.setAttribute('aria-expanded', String(!expanded));
  alert('Mobile menu: For demo, use links in header. Implement full mobile nav if needed.');
});

// register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/src/sw.js').catch(console.warn);
  });
}

render();
