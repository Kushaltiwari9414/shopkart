// =====================================================================
// SHOPKART — Main Application Script
// Handles: product rendering, cart (add/remove/qty), search filtering,
// hero slider, side menu, cart drawer, toast notifications
// =====================================================================

let cart = {}; // { productId: qty }

// ---------------------------------------------------------------------
// PRODUCT CARD TEMPLATES
// ---------------------------------------------------------------------
function productCardHTML(p) {
  const discount = p.oldPrice ? Math.round(100 - (p.price / p.oldPrice) * 100) : 0;
  return `
    <div class="product-card" data-id="${p.id}">
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      <div class="product-thumb">${p.emoji}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-rating">
        <span>${renderStars(p.rating)}</span>
        <span class="count">(${p.reviews.toLocaleString('en-IN')})</span>
      </div>
      <div class="price-row">
        <span class="product-price">${formatPrice(p.price)}</span>
        ${p.oldPrice ? `<span class="product-oldprice">${formatPrice(p.oldPrice)}</span>` : ''}
        ${discount > 0 ? `<span class="product-discount">${discount}% off</span>` : ''}
      </div>
      <button class="add-cart-btn" data-id="${p.id}">Add to Cart</button>
    </div>
  `;
}

function dealTileHTML(p) {
  const discount = p.oldPrice ? Math.round(100 - (p.price / p.oldPrice) * 100) : 0;
  return `
    <div class="deal-tile" data-id="${p.id}">
      <div class="deal-thumb">
        ${discount > 0 ? `<span class="deal-badge">${discount}% off</span>` : ''}
        ${p.emoji}
      </div>
      <div class="deal-info">
        <div class="d-name">${p.name}</div>
        <div class="deal-price-row">
          <span class="deal-price">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="deal-oldprice">${formatPrice(p.oldPrice)}</span>` : ''}
        </div>
      </div>
    </div>
  `;
}

function qcItemHTML(p) {
  return `
    <div class="qc-item" data-id="${p.id}">
      <div class="qc-thumb">${p.emoji}</div>
      <div class="qc-name">${p.name}</div>
    </div>
  `;
}

// ---------------------------------------------------------------------
// RENDER SECTIONS
// ---------------------------------------------------------------------
function renderProductGrid(containerId, products) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = products.map(productCardHTML).join('');
}

function renderDealsRow(products) {
  const el = document.getElementById('dealsRow');
  el.innerHTML = products.map(dealTileHTML).join('');
}

function renderQuickCats() {
  document.getElementById('qcElectronics').innerHTML = getByCategory('electronics', 4).map(qcItemHTML).join('');
  document.getElementById('qcHome').innerHTML = getByCategory('home', 4).map(qcItemHTML).join('');
  document.getElementById('qcFashion').innerHTML = getByCategory('fashion', 4).map(qcItemHTML).join('');
}

function renderDealOfDay() {
  const p = PRODUCTS.find(p => p.id === 'e1');
  const discount = Math.round(100 - (p.price / p.oldPrice) * 100);
  document.getElementById('dealOfDay').innerHTML = `
    <div class="dod-thumb">${p.emoji}</div>
    <div class="dod-info">
      <span class="dod-name">${p.name}</span>
      <span class="dod-price">${formatPrice(p.price)}</span>
      <span class="dod-old">${formatPrice(p.oldPrice)}</span>
      <div><span class="dod-badge">${discount}% off — Today only</span></div>
    </div>
  `;
}

function renderAll(productList) {
  renderProductGrid('electronicsGrid', productList.filter(p => p.category === 'electronics'));
  renderProductGrid('fashionGrid', productList.filter(p => p.category === 'fashion'));
  renderProductGrid('homeGrid', productList.filter(p => p.category === 'home'));
}

function initialRender() {
  renderAll(PRODUCTS);
  renderDealsRow(PRODUCTS.filter(p => p.badge).slice(0, 10));
  renderQuickCats();
  renderDealOfDay();
}

// ---------------------------------------------------------------------
// CART LOGIC
// ---------------------------------------------------------------------
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCartUI();
  showToast('Added to cart');
}

function removeFromCart(id) {
  delete cart[id];
  updateCartUI();
  renderCartDrawer();
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id] += delta;
  if (cart[id] <= 0) {
    delete cart[id];
  }
  updateCartUI();
  renderCartDrawer();
}

function getCartCount() {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function getCartSubtotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = PRODUCTS.find(p => p.id === id);
    return sum + (p ? p.price * qty : 0);
  }, 0);
}

function updateCartUI() {
  document.getElementById('cartCount').textContent = getCartCount();
}

function renderCartDrawer() {
  const itemsEl = document.getElementById('cartItems');
  const entries = Object.entries(cart);

  if (entries.length === 0) {
    itemsEl.innerHTML = '<p class="empty-cart-msg" id="emptyCartMsg">Your cart is empty.</p>';
  } else {
    itemsEl.innerHTML = entries.map(([id, qty]) => {
      const p = PRODUCTS.find(p => p.id === id);
      if (!p) return '';
      return `
        <div class="cart-item" data-id="${id}">
          <div class="cart-item-thumb">${p.emoji}</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-price">${formatPrice(p.price * qty)}</div>
            <div class="qty-control">
              <button class="qty-minus" data-id="${id}">−</button>
              <span>${qty}</span>
              <button class="qty-plus" data-id="${id}">+</button>
            </div>
            <button class="remove-item-btn" data-id="${id}">Remove</button>
          </div>
        </div>
      `;
    }).join('');
  }

  document.getElementById('cartSubtotal').textContent = formatPrice(getCartSubtotal());
}

// ---------------------------------------------------------------------
// SEARCH / FILTER
// ---------------------------------------------------------------------
function performSearch(query, category) {
  query = query.trim().toLowerCase();
  let results = PRODUCTS;

  if (category && category !== 'all') {
    results = results.filter(p => p.category === category);
  }
  if (query) {
    results = results.filter(p => p.name.toLowerCase().includes(query));
  }

  // Scroll to results area and render a combined view by temporarily
  // repurposing the electronics/fashion/home grids isn't ideal —
  // instead, show results inline by scrolling to a dedicated area.
  showSearchResults(results, query);
}

function showSearchResults(results, query) {
  // Remove existing results block if present
  let resultsSection = document.getElementById('searchResultsSection');
  if (resultsSection) resultsSection.remove();

  resultsSection = document.createElement('section');
  resultsSection.className = 'product-section';
  resultsSection.id = 'searchResultsSection';
  resultsSection.innerHTML = `
    <div class="section-heading">
      <h2>${results.length} result${results.length !== 1 ? 's' : ''} ${query ? `for "${query}"` : ''}</h2>
      <a href="#" id="clearSearchBtn" class="see-all">Clear search ›</a>
    </div>
    <div class="product-grid">
      ${results.length ? results.map(productCardHTML).join('') : '<p style="padding:20px;color:var(--muted);">No products matched your search. Try a different keyword.</p>'}
    </div>
  `;

  const heroEl = document.querySelector('.hero');
  heroEl.insertAdjacentElement('afterend', resultsSection);
  resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

  document.getElementById('clearSearchBtn').addEventListener('click', (e) => {
    e.preventDefault();
    resultsSection.remove();
    document.getElementById('searchInput').value = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---------------------------------------------------------------------
// HERO SLIDER
// ---------------------------------------------------------------------
let currentSlide = 0;
let slideInterval;

function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('heroDots');

  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  document.getElementById('prevSlide').addEventListener('click', () => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
    resetAutoplay();
  });
  document.getElementById('nextSlide').addEventListener('click', () => {
    goToSlide((currentSlide + 1) % slides.length);
    resetAutoplay();
  });

  startAutoplay();
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = index;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function startAutoplay() {
  const slides = document.querySelectorAll('.hero-slide');
  slideInterval = setInterval(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, 5000);
}

function resetAutoplay() {
  clearInterval(slideInterval);
  startAutoplay();
}

// ---------------------------------------------------------------------
// TOAST
// ---------------------------------------------------------------------
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2200);
}

// ---------------------------------------------------------------------
// EVENT DELEGATION (cart buttons added dynamically)
// ---------------------------------------------------------------------
document.addEventListener('click', (e) => {
  // Add to cart
  if (e.target.classList.contains('add-cart-btn')) {
    const id = e.target.dataset.id;
    addToCart(id);
    e.target.textContent = 'Added ✓';
    e.target.classList.add('added');
    setTimeout(() => {
      e.target.textContent = 'Add to Cart';
      e.target.classList.remove('added');
    }, 1200);
  }

  // Qty controls inside cart drawer
  if (e.target.classList.contains('qty-plus')) {
    changeQty(e.target.dataset.id, 1);
  }
  if (e.target.classList.contains('qty-minus')) {
    changeQty(e.target.dataset.id, -1);
  }
  if (e.target.classList.contains('remove-item-btn')) {
    removeFromCart(e.target.dataset.id);
  }

  // Clicking a product/deal tile (not the add-to-cart button) -> quick toast preview
  const card = e.target.closest('.deal-tile, .qc-item');
  if (card && !e.target.classList.contains('add-cart-btn')) {
    const id = card.dataset.id;
    const p = PRODUCTS.find(p => p.id === id);
    if (p) showToast(`${p.name} — ${formatPrice(p.price)}`);
  }
});

// ---------------------------------------------------------------------
// SIDE MENU
// ---------------------------------------------------------------------
function initSideMenu() {
  const sideMenu = document.getElementById('sideMenu');
  const overlay = document.getElementById('overlay');

  document.getElementById('allMenuBtn').addEventListener('click', () => {
    sideMenu.classList.add('open');
    overlay.classList.add('show');
  });
  document.getElementById('closeSideMenu').addEventListener('click', closeSideMenu);
  overlay.addEventListener('click', closeSideMenu);

  function closeSideMenu() {
    sideMenu.classList.remove('open');
    overlay.classList.remove('show');
  }
}

// ---------------------------------------------------------------------
// CART DRAWER
// ---------------------------------------------------------------------
function initCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');

  document.getElementById('cartBtn').addEventListener('click', () => {
    renderCartDrawer();
    drawer.classList.add('open');
    overlay.classList.add('show');
  });
  document.getElementById('closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (getCartCount() === 0) {
      showToast('Your cart is empty');
      return;
    }
    showToast('This is a demo — checkout is not connected to payment.');
  });

  function closeCart() {
    drawer.classList.remove('open');
    overlay.classList.remove('show');
  }
}

// ---------------------------------------------------------------------
// SEARCH FORM
// ---------------------------------------------------------------------
function initSearch() {
  document.getElementById('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const query = document.getElementById('searchInput').value;
    const category = document.getElementById('categorySelect').value;
    performSearch(query, category);
  });
}

// ---------------------------------------------------------------------
// BACK TO TOP
// ---------------------------------------------------------------------
function initBackToTop() {
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---------------------------------------------------------------------
// ACCOUNT / ORDERS BUTTONS (demo placeholders)
// ---------------------------------------------------------------------
function initHeaderPlaceholders() {
  document.getElementById('accountBtn').addEventListener('click', () => {
    showToast('Demo only — sign-in is not implemented.');
  });
  document.getElementById('ordersBtn').addEventListener('click', () => {
    showToast('Demo only — no orders yet.');
  });
}

// ---------------------------------------------------------------------
// INIT
// ---------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initialRender();
  initHeroSlider();
  initSideMenu();
  initCartDrawer();
  initSearch();
  initBackToTop();
  initHeaderPlaceholders();
  updateCartUI();
});
