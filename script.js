/* ============================================================
   MATI ARTISAN HUB — script.js
   Features:
   1. AI Currency Converter (PHP → USD/EUR/JPY/GBP + cm→in)
   2. Product Gallery with CSS Grid + category filter
   3. Smart Add to Cart (localStorage persistence)
   4. Cart Drawer with visual feedback (bounce animation)
   5. Responsive Checkout Form with Real-time Validation
   6. Shipping Tracker (Tracking ID → Progress Timeline)
   7. Social Proof Notifications (rotating popups)
   ============================================================ */

/* ============================================================
   1. CURRENCY CONVERTER DATA
   Replace these with a live API later:
   https://exchangerate-api.com (free tier available)
   ============================================================ */
const RATES = {
  USD: 0.01804,
  EUR: 0.01665,
  JPY: 2.73,
  GBP: 0.01428,
};

const SYMBOLS = {
  USD: '$',
  EUR: '€',
  JPY: '¥',
  GBP: '£',
};

// Current active currency (changed by dropdown)
let currentCurrency = 'USD';

// Convert PHP amount to selected currency
function getConvertedPrice(phpAmount) {
  const rate   = RATES[currentCurrency];
  const symbol = SYMBOLS[currentCurrency];
  const value  = (phpAmount * rate).toFixed(2);
  return symbol + value;
}

// Currency converter strip (PHP input → converted output)
function convertCurrency() {
  const php = parseFloat(document.getElementById('phpInput').value) || 0;
  const cur = document.getElementById('converterCurrency').value;

  // Keep nav dropdown in sync
  currentCurrency = cur;
  document.getElementById('currencySelect').value = cur;

  const value  = (php * RATES[cur]).toFixed(2);
  document.getElementById('convertedResult').textContent = SYMBOLS[cur] + value;

  // Re-render prices on all product cards
  renderProducts(currentFilter);
  updateCartUI();
}

// Nav dropdown changes currency
function updateCurrency() {
  const cur = document.getElementById('currencySelect').value;
  currentCurrency = cur;
  document.getElementById('converterCurrency').value = cur;
  renderProducts(currentFilter);
  updateCartUI();
  convertCurrency();
}

// Centimeter → Inch converter
function convertCm() {
  const cm = parseFloat(document.getElementById('cmInput').value) || 0;
  document.getElementById('inchResult').textContent = (cm / 2.54).toFixed(2) + ' in';
}

/* ============================================================
   2. PRODUCT DATA
   In production: fetch this from Firebase Firestore
   db.collection('products').get()
   ============================================================ */
const PRODUCTS = [
  {
    id: 1,
    name:     'Abaca Woven Shoulder Bag',
    origin:   'Davao Oriental',
    price:    2500,
    emoji:    '👜',
    category: 'bags',
    badge:    'Best Seller',
    stars:    5,
  },
  {
    id: 2,
    name:     'Rattan Fruit Bowl Set',
    origin:   'Mati City',
    price:    1800,
    emoji:    '🧺',
    category: 'home',
    badge:    'Handmade',
    stars:    5,
  },
  {
    id: 3,
    name:     'Shell & Brass Necklace',
    origin:   'Mati Bay',
    price:    950,
    emoji:    '📿',
    category: 'jewelry',
    badge:    'Limited Stock',
    stars:    4,
  },
  {
    id: 4,
    name:     'Capiz Window Panel',
    origin:   'Davao Oriental',
    price:    3200,
    emoji:    '🪟',
    category: 'home',
    badge:    'Direct from Artisan',
    stars:    5,
  },
  {
    id: 5,
    name:     'Buri Leaf Clutch Bag',
    origin:   'Mati City',
    price:    1500,
    emoji:    '👝',
    category: 'bags',
    badge:    'Limited Stock',
    stars:    4,
  },
  {
    id: 6,
    name:     'Coconut Shell Earrings',
    origin:   'Mati Bay',
    price:    480,
    emoji:    '✨',
    category: 'jewelry',
    badge:    'New',
    stars:    5,
  },
  {
    id: 7,
    name:     'Abaca Placemats (Set of 4)',
    origin:   'Davao Oriental',
    price:    1200,
    emoji:    '🍽️',
    category: 'home',
    badge:    'Handmade',
    stars:    4,
  },
  {
    id: 8,
    name:     'Banig Sleeping Mat',
    origin:   'Mati City',
    price:    2800,
    emoji:    '🛏️',
    category: 'home',
    badge:    'Traditional',
    stars:    5,
  },
];

// Active category filter
let currentFilter = 'all';

// Render product cards into the CSS Grid
function renderProducts(filter) {
  const grid    = document.getElementById('productGrid');
  const filtered = filter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(product => `
    <div class="product-card" onclick="addToCart(${product.id})" role="button"
         aria-label="Add ${product.name} to cart">

      <div class="product-img">
        <!-- Replace emoji with: <img src="images/${product.id}.webp"
             loading="lazy" alt="${product.name}"
             srcset="images/${product.id}-sm.webp 400w, images/${product.id}.webp 800w"> -->
        <div class="product-img-inner">${product.emoji}</div>
        <span class="product-badge ${product.badge === 'Limited Stock' ? 'badge-limited' : ''}">
          ${product.badge}
        </span>
        <div class="add-overlay">+ Add to Cart</div>
      </div>

      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-origin">From ${product.origin}</div>
        <div class="product-price">
          <span class="price-php">₱${product.price.toLocaleString()}</span>
          <span class="price-converted">${getConvertedPrice(product.price)}</span>
        </div>
        <div class="product-stars">${'⭐'.repeat(product.stars)}</div>
      </div>
    </div>
  `).join('');
}

// Filter buttons
function filterProducts(category, btn) {
  currentFilter = category;

  // Update active button style
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  renderProducts(category);
}

/* ============================================================
   3. CART — localStorage persistence
   ============================================================ */
// Load cart from localStorage on page load
let cart = JSON.parse(localStorage.getItem('mati_cart') || '[]');

function saveCart() {
  localStorage.setItem('mati_cart', JSON.stringify(cart));
}

function addToCart(productId) {
  const product  = PRODUCTS.find(p => p.id === productId);
  const existing = cart.find(c => c.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();

  // Visual feedback: bounce the cart count badge
  const countBadge = document.getElementById('cartCount');
  countBadge.classList.remove('bounce');
  void countBadge.offsetWidth; // force reflow to restart animation
  countBadge.classList.add('bounce');
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById('cartCount').textContent = totalItems;

  const itemsContainer = document.getElementById('cartItems');

  if (cart.length === 0) {
    itemsContainer.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
    document.getElementById('drawerTotal').textContent = getConvertedPrice(0);
  } else {
    itemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-emoji">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">
            ₱${item.price.toLocaleString()} × ${item.qty}
            = ${getConvertedPrice(item.price * item.qty)}
          </div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${item.id})"
                aria-label="Remove ${item.name}">×</button>
      </div>
    `).join('');

    const totalPhp = cart.reduce((sum, c) => sum + (c.price * c.qty), 0);
    document.getElementById('drawerTotal').textContent = getConvertedPrice(totalPhp);
  }

  updateOrderSummary();
}

// Toggle cart drawer open/close
function toggleCart() {
  const drawer  = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  drawer.classList.toggle('open');
  overlay.classList.toggle('open');
}

/* ============================================================
   4. ORDER SUMMARY (Checkout page sync)
   ============================================================ */
function updateOrderSummary() {
  const summaryItems = document.getElementById('summaryItems');
  const summaryTotal = document.getElementById('summaryTotal');

  if (cart.length === 0) {
    summaryItems.innerHTML = '<p class="summary-empty">Add items from the gallery to see your order summary.</p>';
    summaryTotal.style.display = 'none';
  } else {
    summaryItems.innerHTML = cart.map(item => `
      <div class="summary-item">
        <span>${item.name} ×${item.qty}</span>
        <span>${getConvertedPrice(item.price * item.qty)}</span>
      </div>
    `).join('');

    const totalPhp = cart.reduce((sum, c) => sum + (c.price * c.qty), 0);
    summaryTotal.style.display = 'flex';
    document.getElementById('totalPrice').textContent = getConvertedPrice(totalPhp);
  }
}

/* ============================================================
   5. CHECKOUT FORM — Real-time Validation
   ============================================================ */
function validateField(inputEl, type) {
  let isValid = true;

  if (type === 'email') {
    // Email must contain @ and a dot after it
    isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputEl.value);
  } else if (type === 'zip') {
    // ZIP: 3–10 alphanumeric characters (works for US, PH, JP, etc.)
    isValid = /^[0-9A-Z\-\s]{3,10}$/i.test(inputEl.value);
  } else {
    // Generic required field
    isValid = inputEl.value.trim().length > 0;
  }

  // Only show error after user has typed something
  if (inputEl.value.length > 0) {
    inputEl.classList.toggle('error', !isValid);
  } else {
    inputEl.classList.remove('error');
  }
}

function submitCheckout() {
  const fields = ['fname', 'lname', 'email', 'address', 'zip'];
  let allValid = true;

  // Check all fields
  fields.forEach(fieldId => {
    const el = document.getElementById(fieldId);
    if (!el.value.trim()) {
      el.classList.add('error');
      allValid = false;
    }
  });

  // Extra email check
  const emailEl = document.getElementById('email');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
    emailEl.classList.add('error');
    allValid = false;
  }

  if (!allValid) {
    alert('Please fill in all required fields correctly.');
    return;
  }

  if (cart.length === 0) {
    alert('Your cart is empty! Please add some products first.');
    return;
  }

  // Generate unique Tracking ID
  const trackingId = 'MATI-' + new Date().getFullYear() + '-' +
    Math.floor(100000 + Math.random() * 900000);

  // Pre-fill tracking input
  document.getElementById('trackInput').value = trackingId;

  alert(
    '✅ Order Placed Successfully!\n\n' +
    'Your Tracking ID: ' + trackingId + '\n\n' +
    'You will receive email updates at each shipping milestone.\n' +
    'Go to the Track Order section to follow your package.'
  );

  // Clear cart after successful order
  cart = [];
  saveCart();
  updateCartUI();

  // Scroll to tracking section
  document.getElementById('tracking').scrollIntoView({ behavior: 'smooth' });
}

/* ============================================================
   6. SHIPPING TRACKER
   ============================================================ */
function showTracking() {
  const trackingId = document.getElementById('trackInput').value.trim();

  if (!trackingId) {
    alert('Please enter a Tracking ID first.');
    return;
  }

  // Update the displayed tracking ID
  document.getElementById('trackingIdDisplay').textContent = trackingId;

  // Show the timeline
  document.getElementById('trackingTimeline').style.display = 'block';

  // Scroll to it
  document.getElementById('trackingTimeline').scrollIntoView({ behavior: 'smooth' });
}

/* ============================================================
   7. SOCIAL PROOF NOTIFICATIONS
   Rotates every 8 seconds — in production, pull from Firebase
   db.collection('recent_purchases').orderBy('timestamp', 'desc').limit(5)
   ============================================================ */
const SOCIAL_NOTIFICATIONS = [
  { flag: '🇪🇸', name: 'Carlos from Madrid',     action: 'just purchased the woven bag!' },
  { flag: '🇺🇸', name: 'Sarah from New York',    action: 'added the rattan bowl to cart!' },
  { flag: '🇯🇵', name: 'Kenji from Tokyo',        action: 'just completed a purchase!' },
  { flag: '🇩🇪', name: 'Anna from Berlin',        action: 'left a 5-star review!' },
  { flag: '🇦🇺', name: 'Liam from Sydney',        action: 'is viewing this product now!' },
  { flag: '🇨🇦', name: 'Marie from Toronto',      action: 'just purchased the necklace!' },
  { flag: '🇬🇧', name: 'James from London',       action: 'added the capiz panel to cart!' },
];

let notifIndex = 0;

function showSocialProof() {
  const el = document.getElementById('socialProof');
  const n  = SOCIAL_NOTIFICATIONS[notifIndex % SOCIAL_NOTIFICATIONS.length];

  document.getElementById('spText').innerHTML = `
    <span class="sp-flag">${n.flag}</span>
    <span class="sp-name">${n.name}</span><br>
    <span class="sp-action">${n.action}</span>
  `;

  // Slide in
  el.classList.add('show');

  // Slide out after 4 seconds
  setTimeout(() => el.classList.remove('show'), 4000);

  notifIndex++;
}

/* ============================================================
   8. MOBILE MENU
   ============================================================ */
function toggleMobileMenu() {
  document.getElementById('mobileNav').classList.toggle('open');
}

/* ============================================================
   9. INITIALIZATION — runs on page load
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

  // Render product gallery
  renderProducts('all');

  // Restore cart from localStorage and update UI
  updateCartUI();

  // Initialize currency converter display
  convertCurrency();
  convertCm();

  // Start social proof notifications after 2s, then every 8s
  setTimeout(() => {
    showSocialProof();
    setInterval(showSocialProof, 8000);
  }, 2000);

  console.log('✅ Mati Artisan Hub loaded successfully!');
  console.log('💡 Next step: Connect Firebase for live data.');
  console.log('   See: https://console.firebase.google.com');
});
