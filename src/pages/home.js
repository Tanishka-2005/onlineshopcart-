export default async function renderHome() {
  const wrap = document.createElement('div');
  wrap.className = 'container';
  wrap.innerHTML = `
    <section class="hero">
      <div>
        <h1>Frictionless shopping, blazing speed.</h1>
        <p class="lead">A demo store focused on performance, accessibility and responsive design.</p>
        <div class="kv">
          <a data-link class="btn" href="/products">Shop Products</a>
          <a data-link class="btn" href="/cart" style="background:transparent;border:1px solid rgba(255,255,255,0.04);color:var(--muted)">View Cart</a>
        </div>
      </div>
      <div class="card center">
        <picture>
          <source type="image/webp" srcset="/public/images/hero@1x.jpg">
          <img src="/public/images/hero@1x.jpg" alt="Showcase" loading="lazy" style="width:100%;border-radius:10px" />
        </picture>
      </div>
    </section>

    <section class="card">
      <h2>Highlights</h2>
      <ul>
        <li>Lazy images and code splitting</li>
        <li>Cart with localStorage persistence</li>
        <li>Accessible HTML and responsive UI</li>
      </ul>
    </section>
  `;
  return wrap;
}
