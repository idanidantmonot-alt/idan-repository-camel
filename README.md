# 🐪 CAMEL MENTALITY — Website

> **"Built for the ones who survive the desert."**

Dark Streetwear / Cyber Desert brand website. Static site, ready for GitHub Pages.

---

## 📁 Project Structure

```
camel-mentality/
├── index.html          # Main page (all sections)
├── style.css           # All styles — Dark Cyber Desert theme
├── script.js           # All JS — products, cart, orders, admin
├── assets/
│   ├── favicon.svg     # Site favicon (cat silhouette)
│   ├── og-image.jpg    # Open Graph image (add your own, 1200×630)
│   └── tee-placeholder-*.svg  # Auto-generated if missing
└── README.md           # This file
```

---

## 🚀 How to Upload to GitHub

### Step 1 — Create a GitHub Account
If you don't have one: [https://github.com/join](https://github.com/join)

### Step 2 — Create a New Repository
1. Go to [https://github.com/new](https://github.com/new)
2. Name it: `camel-mentality`
3. Set to **Public**
4. Click **Create repository**

### Step 3 — Upload Files
**Option A — Via browser (easiest):**
1. Open your new repository on GitHub
2. Click **"uploading an existing file"**
3. Drag all files and folders from your project
4. Click **Commit changes**

**Option B — Via Git CLI:**
```bash
cd camel-mentality
git init
git add .
git commit -m "Initial commit - Camel Mentality website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/camel-mentality.git
git push -u origin main
```

---

## 🌐 How to Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top tab)
3. Click **Pages** (left sidebar)
4. Under **Source** → select **Deploy from a branch**
5. Choose **main** branch, **/ (root)** folder
6. Click **Save**
7. Wait ~60 seconds → your site will be live at:
   `https://YOUR_USERNAME.github.io/camel-mentality/`

---

## 🔥 How to Connect Firebase (for Orders)

### Step 1 — Create Firebase Project
1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click **"Add project"**
3. Name it: `camel-mentality`
4. Disable Google Analytics (optional)
5. Click **Create project**

### Step 2 — Create Firestore Database
1. In Firebase Console → click **"Firestore Database"**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (allows read/write for 30 days)
4. Select a region (e.g. `europe-west1`) → click **Enable**

### Step 3 — Get Your Config Keys
1. In Firebase Console → click the **gear icon ⚙️** → **Project settings**
2. Scroll down to **"Your apps"** → click **"</>"** (web app icon)
3. Name it: `camel-mentality-web`
4. Click **Register app**
5. You'll see a `firebaseConfig` object like:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "camel-mentality.firebaseapp.com",
  projectId: "camel-mentality",
  storageBucket: "camel-mentality.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

### Step 4 — Paste into script.js
Open `script.js` and find the section:
```javascript
// ▼▼▼ PASTE YOUR FIREBASE CONFIG HERE ▼▼▼
const FIREBASE_CONFIG = {
  apiKey:            "YOUR_API_KEY",
  ...
```
Replace with your actual values.

### Step 5 — View Orders
1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Select your project → **Firestore Database**
3. Click the **"orders"** collection
4. Each document = one customer order ✅

---

## 🛍️ How to Update Products

Open `script.js` and find the `PRODUCTS` array at the top:

```javascript
const PRODUCTS = [
  {
    id: 1,
    name: "DESERT GHOST",       // ← Product name
    desc: "Oversized drop...",   // ← Short description
    price: 159,                  // ← Price in ₪
    badge: "BESTSELLER",         // ← Badge text (or null for none)
    image: "assets/tee1.jpg",    // ← Path to your image
    colors: [
      { label: "Black", hex: "#000000" },
      { label: "Sand",  hex: "#c8b99a" }
    ]
  },
  // Add more products here...
];
```

### Adding Product Images
1. Place your `.jpg` or `.png` image in the `assets/` folder
2. Update the `image` field in the product object
3. Recommended image size: **800×800px** (square)

---

## 🔑 Admin Panel

- Scroll to the bottom of the page and click the **shield icon** in the navbar
- Default password: `camel2024`
- **Change the password** in `script.js`:
```javascript
const ADMIN_PASSWORD = "camel2024"; // ← Change this!
```

The admin panel shows:
- All orders stored locally in the browser
- Customer name, phone, Instagram
- Items ordered (name, size, qty)
- Total price
- Order status (New / In Progress / Completed)

> **Note:** Local orders are stored in the browser's localStorage. Firebase orders are stored in the cloud.

---

## 🎨 How to Customize Colors

Open `style.css` and find the `:root` section at the top:

```css
:root {
  --neon:   #00ff88;  /* ← Change the neon green color */
  --black:  #000000;  /* ← Main background */
  --dark2:  #111111;  /* ← Section backgrounds */
}
```

---

## 📱 Features

- ✅ Responsive — works on mobile, tablet, desktop
- ✅ Loading animation with cat icon
- ✅ Green neon glow effects
- ✅ Hero with animated particles
- ✅ Product grid with size/color/qty selectors
- ✅ Shopping cart (persists with localStorage)
- ✅ Order form with validation
- ✅ Firebase Firestore integration (optional)
- ✅ Admin dashboard with order management
- ✅ Toast notifications
- ✅ Scroll reveal animations
- ✅ Mobile hamburger menu
- ✅ SEO meta tags + Open Graph
- ✅ Black cat with glowing green eyes
- ✅ "The Camel Code" brand philosophy section

---

## 📞 Support & Contact

Instagram: @your_brand_handle

---

*CAMEL MENTALITY © 2024. All rights reserved.*
