/**
 * CAMEL MENTALITY — script.js
 * Vanilla JS | No dependencies
 * ============================================================
 */

/* ===== PRODUCTS DATA ===== */
// To add/edit products, modify this array.
// Images: place your images in assets/ and update the path below.
// Colors: use hex codes. The first color is the default.
const PRODUCTS = [
  {
    id: 1,
    name: "DESERT GHOST",
    desc: "Oversized drop-shoulder. 100% cotton. Printed front graphic.",
    price: 159,
    badge: "BESTSELLER",
    image: "assets/tee-placeholder-1.svg",
    colors: [
      { label: "Black",     hex: "#000000" },
      { label: "Sand",      hex: "#c8b99a" },
      { label: "Olive",     hex: "#4a5240" }
    ]
  },
  {
    id: 2,
    name: "NEON CAMEL",
    desc: "Slim fit. Heavyweight 220gsm. Glow-in-dark print.",
    price: 179,
    badge: "NEW",
    image: "assets/tee-placeholder-2.svg",
    colors: [
      { label: "Black",     hex: "#000000" },
      { label: "Charcoal",  hex: "#2d2d2d" }
    ]
  },
  {
    id: 3,
    name: "VOID WALKER",
    desc: "Boxy fit. Acid-wash distress. Side split hem.",
    price: 195,
    badge: "LIMITED",
    image: "assets/tee-placeholder-3.svg",
    colors: [
      { label: "Black",     hex: "#000000" },
      { label: "Washed",    hex: "#3a3a3a" },
      { label: "White",     hex: "#f0f0f0" }
    ]
  },
  {
    id: 4,
    name: "SILENT DUNE",
    desc: "Regular fit. Embroidered logo chest. Minimal.",
    price: 149,
    badge: null,
    image: "assets/tee-placeholder-4.svg",
    colors: [
      { label: "Black",     hex: "#000000" },
      { label: "Cream",     hex: "#f5f0e8" }
    ]
  },
  {
    id: 5,
    name: "MIRAGE DROP",
    desc: "Long-sleeve. UV reactive ink. Heavyweight.",
    price: 210,
    badge: "RARE",
    image: "assets/tee-placeholder-5.svg",
    colors: [
      { label: "Black",     hex: "#000000" },
      { label: "Deep Blue", hex: "#0d1b2a" }
    ]
  },
  {
    id: 6,
    name: "OASIS CREW",
    desc: "Crewneck sweatshirt. 350gsm fleece. Back print.",
    price: 249,
    badge: "NEW",
    image: "assets/tee-placeholder-6.svg",
    colors: [
      { label: "Black",      hex: "#000000" },
      { label: "Desert",     hex: "#8b6914" },
      { label: "Stone",      hex: "#6b6560" }
    ]
  }
];

/* ===== SIZES ===== */
const SIZES = ["XS", "S", "M", "L", "XL"];

/* ===== STATE ===== */
let cart = JSON.parse(localStorage.getItem("cm_cart") || "[]");

// Track per-product UI selections
const productSelections = {}; // { productId: { size, color, qty } }

/* ============================================================
   LOADER
   ============================================================ */
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) {
      loader.classList.add("hidden");
      document.body.classList.remove("loading");
    }
  }, 2200);
  document.body.classList.add("loading");
});

/* ============================================================
   NAVBAR SCROLL EFFECT
   ============================================================ */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
});

/* ============================================================
   MOBILE MENU
   ============================================================ */
function toggleMenu() {
  const links = document.getElementById("navLinks");
  const hamburger = document.getElementById("hamburger");
  links.classList.toggle("open");
  hamburger.classList.toggle("open");
}
function closeMenu() {
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("hamburger").classList.remove("open");
}

/* ============================================================
   HERO PARTICLES
   ============================================================ */
function createParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement("div");
    p.classList.add("particle");
    p.style.left    = Math.random() * 100 + "vw";
    p.style.bottom  = "0";
    p.style.width   = Math.random() * 3 + 1 + "px";
    p.style.height  = p.style.width;
    p.style.animationDuration  = Math.random() * 15 + 8 + "s";
    p.style.animationDelay    = Math.random() * 10 + "s";
    p.style.opacity = Math.random() * 0.6 + 0.2;
    container.appendChild(p);
  }
}
createParticles();

/* ============================================================
   RENDER PRODUCTS
   ============================================================ */
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map(p => {
    // Init selection state
    productSelections[p.id] = {
      size:  null,
      color: p.colors[0].label,
      qty:   1
    };

    const colorsHTML = p.colors.map(c =>
      `<button
        class="color-btn ${c === p.colors[0] ? 'active' : ''}"
        style="background:${c.hex}; outline: 1px solid rgba(255,255,255,0.1);"
        title="${c.label}"
        onclick="selectColor(${p.id}, '${c.label}', this)"
      ></button>`
    ).join("");

    const sizesHTML = SIZES.map(s =>
      `<button class="size-btn" onclick="selectSize(${p.id}, '${s}', this)">${s}</button>`
    ).join("");

    return `
      <div class="product-card reveal">
        ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ""}
        <div class="product-img-wrapper" onclick="openModal(${p.id})">
          <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src=createPlaceholderDataURL('${p.name}')">
          <div class="product-overlay">
            <button>QUICK VIEW</button>
          </div>
        </div>
        <div class="product-body">
          <div class="product-name">${p.name}</div>
          <div class="product-desc">${p.desc}</div>
          <div class="product-price">₪${p.price}</div>

          <span class="size-label">SIZE</span>
          <div class="size-options" id="sizes-${p.id}">${sizesHTML}</div>

          <span class="color-label">COLOR</span>
          <div class="color-options" id="colors-${p.id}">${colorsHTML}</div>

          <span class="qty-label">QTY</span>
          <div class="qty-control" style="margin-bottom:16px">
            <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
            <div class="qty-display" id="qty-display-${p.id}">1</div>
            <button class="qty-btn" onclick="changeQty(${p.id}, +1)">+</button>
          </div>

          <button class="btn btn-primary btn-full" onclick="addToCart(${p.id})">
            <i class="fas fa-plus"></i> Add to Order
          </button>
        </div>
      </div>
    `;
  }).join("");

  // Trigger scroll reveal for newly created elements
  observeReveal();
}

/* ===== SIZE SELECTION ===== */
function selectSize(productId, size, el) {
  productSelections[productId].size = size;
  const container = document.getElementById(`sizes-${productId}`);
  container.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
  el.classList.add("active");
}

/* ===== COLOR SELECTION ===== */
function selectColor(productId, colorLabel, el) {
  productSelections[productId].color = colorLabel;
  const container = document.getElementById(`colors-${productId}`);
  container.querySelectorAll(".color-btn").forEach(b => b.classList.remove("active"));
  el.classList.add("active");
}

/* ===== QTY CONTROL ===== */
function changeQty(productId, delta) {
  const sel = productSelections[productId];
  sel.qty = Math.max(1, Math.min(10, sel.qty + delta));
  const display = document.getElementById(`qty-display-${productId}`);
  if (display) display.textContent = sel.qty;
}

/* ============================================================
   CART
   ============================================================ */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const sel     = productSelections[productId];

  if (!sel.size) {
    showToast("⚠️ נא לבחור מידה", "error");
    return;
  }

  // Check if same item (id + size + color) already in cart
  const existing = cart.find(item =>
    item.id === productId &&
    item.size === sel.size &&
    item.color === sel.color
  );

  if (existing) {
    existing.qty = Math.min(existing.qty + sel.qty, 10);
  } else {
    cart.push({
      id:    productId,
      name:  product.name,
      price: product.price,
      image: product.image,
      size:  sel.size,
      color: sel.color,
      qty:   sel.qty
    });
  }

  saveCart();
  updateCartUI();
  showToast(`✅ ${product.name} נוסף לסל!`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
  showToast("🗑️ פריט הוסר מהסל");
}

function saveCart() {
  localStorage.setItem("cm_cart", JSON.stringify(cart));
}

function updateCartUI() {
  const countEl  = document.getElementById("cart-count");
  const emptyEl  = document.getElementById("cart-empty");
  const itemsEl  = document.getElementById("cart-items");
  const footerEl = document.getElementById("cart-footer");
  const totalEl  = document.getElementById("cart-total-price");

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (countEl) countEl.textContent = totalItems;

  if (cart.length === 0) {
    if (emptyEl)  emptyEl.style.display  = "block";
    if (itemsEl)  itemsEl.innerHTML       = "";
    if (footerEl) footerEl.style.display  = "none";
    return;
  }

  if (emptyEl)  emptyEl.style.display  = "none";
  if (footerEl) footerEl.style.display  = "flex";
  if (totalEl)  totalEl.textContent     = `₪${totalPrice}`;

  if (itemsEl) {
    itemsEl.innerHTML = cart.map((item, i) => `
      <div class="cart-item">
        <img class="cart-item-img"
             src="${item.image}"
             alt="${item.name}"
             onerror="this.src=createPlaceholderDataURL('${item.name}')"
        >
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-meta">Size: ${item.size} | Color: ${item.color} | Qty: ${item.qty}</div>
        </div>
        <div class="cart-item-price">₪${item.price * item.qty}</div>
        <button class="btn btn-danger btn-sm" onclick="removeFromCart(${i})">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `).join("");
  }
}

function scrollToOrder() {
  if (cart.length === 0) {
    showToast("⚠️ הסל ריק — בחר מוצרים קודם", "error");
    return;
  }
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

/* ============================================================
   ORDER SUBMISSION
   ============================================================ */
async function submitOrder() {
  const btn = document.getElementById("submitOrder");
  const fname   = document.getElementById("fname").value.trim();
  const fphone  = document.getElementById("fphone").value.trim();
  const finsta  = document.getElementById("finsta").value.trim();
  const faddress = document.getElementById("faddress").value.trim();
  const fnotes  = document.getElementById("fnotes").value.trim();

  // Validation
  if (!fname)    { showToast("⚠️ נא להזין שם מלא", "error");   return; }
  if (!fphone)   { showToast("⚠️ נא להזין טלפון", "error");    return; }
  if (!faddress) { showToast("⚠️ נא להזין כתובת", "error");    return; }
  if (cart.length === 0) { showToast("⚠️ הסל ריק", "error");   return; }

  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const orderData = {
    customer: { name: fname, phone: fphone, instagram: finsta, address: faddress, notes: fnotes },
    items: cart,
    total: totalPrice,
    status: "new",
    createdAt: new Date().toISOString()
  };

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> שולח...';

  try {
    await sendOrderToFirebase(orderData);
    // On success
    showToast("🚀 ההזמנה נשלחה בהצלחה! נחזור אליך בקרוב.");
    saveOrderLocally(orderData);
    cart = [];
    saveCart();
    updateCartUI();
    // Clear form
    ["fname","fphone","finsta","faddress","fnotes"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
  } catch (err) {
    console.error("Order error:", err);
    showToast("❌ שגיאה בשליחה — ההזמנה נשמרה מקומית", "error");
    saveOrderLocally(orderData);
  }

  btn.disabled = false;
  btn.innerHTML = '<i class="fas fa-paper-plane"></i> שלח הזמנה';
}

/* ============================================================
   FIREBASE INTEGRATION
   ============================================================
   HOW TO SET UP FIREBASE:
   1. Go to https://console.firebase.google.com
   2. Create a new project (e.g. "camel-mentality")
   3. Go to "Firestore Database" → "Create database" → Start in test mode
   4. Go to "Project Settings" → "Your apps" → Add Web App
   5. Copy the firebaseConfig values and paste them below
   6. In Firestore, orders will appear under the "orders" collection
   ============================================================ */

// ▼▼▼ PASTE YOUR FIREBASE CONFIG HERE ▼▼▼
const FIREBASE_CONFIG = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID"
};
// ▲▲▲ END FIREBASE CONFIG ▲▲▲

let firebaseDb = null;

async function initFirebase() {
  if (FIREBASE_CONFIG.apiKey === "YOUR_API_KEY") return null; // not configured yet
  if (firebaseDb) return firebaseDb;
  try {
    // Dynamically load Firebase SDK (compat version works with GitHub Pages)
    await loadScript("https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js");
    await loadScript("https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js");
    firebase.initializeApp(FIREBASE_CONFIG);
    firebaseDb = firebase.firestore();
    return firebaseDb;
  } catch (e) {
    console.warn("Firebase init failed:", e);
    return null;
  }
}

async function sendOrderToFirebase(orderData) {
  const db = await initFirebase();
  if (!db) {
    // Firebase not configured — save locally only
    console.log("Firebase not configured. Saving locally.");
    return Promise.resolve();
  }
  return db.collection("orders").add(orderData);
}

/* ============================================================
   LOCAL ORDER STORAGE (fallback + admin panel)
   ============================================================ */
function saveOrderLocally(order) {
  const orders = JSON.parse(localStorage.getItem("cm_orders") || "[]");
  order.id = "ORD-" + Date.now();
  order.status = "new";
  orders.push(order);
  localStorage.setItem("cm_orders", JSON.stringify(orders));
}

function getLocalOrders() {
  return JSON.parse(localStorage.getItem("cm_orders") || "[]");
}

/* ============================================================
   ADMIN PANEL
   ============================================================ */
const ADMIN_PASSWORD = "camel2024"; // ← Change this!

function adminLogin() {
  const pw = document.getElementById("adminPassword").value;
  if (pw === ADMIN_PASSWORD) {
    document.getElementById("adminLogin").style.display = "none";
    document.getElementById("adminDashboard").style.display = "block";
    renderAdminDashboard();
    showToast("🔓 כניסת מנהל בוצעה");
  } else {
    showToast("❌ סיסמה שגויה", "error");
  }
}

function adminLogout() {
  document.getElementById("adminLogin").style.display = "block";
  document.getElementById("adminDashboard").style.display = "none";
  document.getElementById("adminPassword").value = "";
}

function renderAdminDashboard() {
  const orders = getLocalOrders();
  const statsEl = document.getElementById("adminStats");
  const tableEl = document.getElementById("ordersTable");

  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
  const newOrders    = orders.filter(o => o.status === "new").length;

  statsEl.innerHTML = `
    <div class="admin-stat-card">
      <div class="num">${orders.length}</div>
      <div class="lbl">TOTAL ORDERS</div>
    </div>
    <div class="admin-stat-card">
      <div class="num">${newOrders}</div>
      <div class="lbl">NEW</div>
    </div>
    <div class="admin-stat-card">
      <div class="num">₪${totalRevenue}</div>
      <div class="lbl">REVENUE</div>
    </div>
  `;

  if (orders.length === 0) {
    tableEl.innerHTML = `<p style="color:var(--gray);text-align:center;padding:40px;">אין הזמנות עדיין.</p>`;
    return;
  }

  tableEl.innerHTML = `
    <div class="orders-table-wrapper">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>שם לקוח</th>
            <th>טלפון</th>
            <th>אינסטגרם</th>
            <th>פריטים</th>
            <th>סה"כ</th>
            <th>תאריך</th>
            <th>סטטוס</th>
            <th>פעולה</th>
          </tr>
        </thead>
        <tbody>
          ${orders.map((o, i) => `
            <tr>
              <td style="font-family:var(--font-mono);color:var(--neon);font-size:0.7rem;">${o.id || i+1}</td>
              <td style="color:var(--white);font-weight:600;">${o.customer?.name || "—"}</td>
              <td><a href="tel:${o.customer?.phone}" style="color:var(--neon)">${o.customer?.phone || "—"}</a></td>
              <td style="color:var(--gray-light)">${o.customer?.instagram || "—"}</td>
              <td style="max-width:200px;">
                ${(o.items || []).map(it => `<div style="font-size:0.75rem;color:var(--gray-light)">${it.name} × ${it.qty} (${it.size})</div>`).join("")}
              </td>
              <td style="font-family:var(--font-head);color:var(--neon);font-weight:900;">₪${o.total || 0}</td>
              <td style="font-family:var(--font-mono);font-size:0.7rem;color:var(--gray);">
                ${new Date(o.createdAt).toLocaleDateString("he-IL")}
              </td>
              <td><span class="order-status status-${o.status || 'new'}">${statusLabel(o.status)}</span></td>
              <td>
                <select
                  onchange="updateOrderStatus(${i}, this.value)"
                  style="background:var(--dark3);color:var(--white);border:1px solid var(--border);padding:4px 8px;font-size:0.7rem;cursor:pointer;"
                >
                  <option value="new"    ${o.status==='new'    ? 'selected' : ''}>חדש</option>
                  <option value="inprog" ${o.status==='inprog' ? 'selected' : ''}>בטיפול</option>
                  <option value="done"   ${o.status==='done'   ? 'selected' : ''}>הושלם</option>
                </select>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function statusLabel(s) {
  const labels = { new: "חדש", inprog: "בטיפול", done: "הושלם" };
  return labels[s] || "חדש";
}

function updateOrderStatus(index, newStatus) {
  const orders = getLocalOrders();
  if (orders[index]) {
    orders[index].status = newStatus;
    localStorage.setItem("cm_orders", JSON.stringify(orders));
    renderAdminDashboard();
    showToast("✅ סטטוס עודכן");
  }
}

/* ============================================================
   PRODUCT MODAL
   ============================================================ */
function openModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal   = document.getElementById("productModal");
  const bodyEl  = document.getElementById("modalBody");

  const colorsHTML = product.colors.map(c =>
    `<button
      class="color-btn"
      style="background:${c.hex};outline:1px solid rgba(255,255,255,0.1)"
      title="${c.label}"
    ></button>`
  ).join("");

  bodyEl.innerHTML = `
    <img class="modal-img"
         src="${product.image}"
         alt="${product.name}"
         onerror="this.src=createPlaceholderDataURL('${product.name}')"
    >
    <div class="modal-body-text">
      ${product.badge ? `<div class="product-badge" style="position:static;display:inline-block;margin-bottom:12px">${product.badge}</div>` : ""}
      <h2>${product.name}</h2>
      <div class="modal-price">₪${product.price}</div>
      <p>${product.desc}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">${colorsHTML}</div>
      <a href="#shop" onclick="closeModal()" class="btn btn-primary btn-full">
        <i class="fas fa-arrow-down"></i> בחר מידה ומחיר
      </a>
    </div>
  `;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("productModal").classList.remove("open");
  document.body.style.overflow = "";
}

// Close modal on ESC
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

/* ============================================================
   TOAST NOTIFICATIONS
   ============================================================ */
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast     = document.createElement("div");
  toast.classList.add("toast");
  if (type === "error") toast.classList.add("error");
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("removing");
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

/* ============================================================
   SCROLL REVEAL ANIMATION
   ============================================================ */
function observeReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger cards
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

/* ============================================================
   PLACEHOLDER IMAGE GENERATOR
   Creates an SVG data URL if product images are missing
   ============================================================ */
function createPlaceholderDataURL(name) {
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#111111"/>
      <rect x="1" y="1" width="398" height="398" fill="none" stroke="#00ff88" stroke-width="1" opacity="0.2"/>
      <!-- Grid lines -->
      <line x1="0" y1="100" x2="400" y2="100" stroke="#00ff88" stroke-width="0.5" opacity="0.1"/>
      <line x1="0" y1="200" x2="400" y2="200" stroke="#00ff88" stroke-width="0.5" opacity="0.1"/>
      <line x1="0" y1="300" x2="400" y2="300" stroke="#00ff88" stroke-width="0.5" opacity="0.1"/>
      <line x1="100" y1="0" x2="100" y2="400" stroke="#00ff88" stroke-width="0.5" opacity="0.1"/>
      <line x1="200" y1="0" x2="200" y2="400" stroke="#00ff88" stroke-width="0.5" opacity="0.1"/>
      <line x1="300" y1="0" x2="300" y2="400" stroke="#00ff88" stroke-width="0.5" opacity="0.1"/>
      <!-- T-shirt shape -->
      <path d="M140 120 L100 100 L80 160 L120 160 L120 300 L280 300 L280 160 L320 160 L300 100 L260 120 C260 120 240 145 200 145 C160 145 140 120 140 120Z"
            fill="#1a1a1a" stroke="#00ff88" stroke-width="1.5" opacity="0.8"/>
      <!-- Initials -->
      <text x="200" y="215" text-anchor="middle" dominant-baseline="middle"
            font-family="monospace" font-size="48" font-weight="bold"
            fill="#00ff88" opacity="0.9">${initials}</text>
      <!-- Name label -->
      <text x="200" y="340" text-anchor="middle"
            font-family="monospace" font-size="14" letter-spacing="3"
            fill="#888888">${name.toUpperCase()}</text>
      <!-- Corner decoration -->
      <text x="20" y="390" font-family="monospace" font-size="10" fill="#00ff88" opacity="0.3">CAMEL MENTALITY</text>
    </svg>
  `;
  return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svg)));
}

/* ============================================================
   UTILITY: Load external script dynamically
   ============================================================ */
function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
    const s = document.createElement("script");
    s.src = src;
    s.onload  = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

/* ============================================================
   CODE CARDS REVEAL
   ============================================================ */
function addRevealToSections() {
  document.querySelectorAll(".code-card, .section-header, .cart-item").forEach(el => {
    el.classList.add("reveal");
  });
}

/* ============================================================
   ACTIVE NAV LINK (scroll spy)
   ============================================================ */
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    navLinks.forEach(a => {
      a.style.color = a.getAttribute("href") === `#${current}` ? "var(--neon)" : "";
    });
  });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
  addRevealToSections();
  observeReveal();
  initScrollSpy();
});
