# 🌿 Mati Artisan Hub
### Local-to-Global E-Commerce Hub

A responsive e-commerce website connecting Filipino artisans from **Mati City, Davao Oriental** to international buyers worldwide.

Built as a BSIT portfolio project.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📱 Responsive Gallery | CSS Grid — 4 columns (desktop), 1 column (mobile) |
| 💱 AI Currency Converter | PHP → USD, EUR, JPY, GBP. Also cm → inches |
| 🛒 Smart Cart | localStorage persistence, visual bounce feedback |
| ✅ Checkout Form | Real-time validation, guest checkout |
| 📦 Shipping Tracker | Progress timeline with unique Tracking IDs |
| 🌍 Social Proof | Rotating buyer notifications from around the world |

---

## 🗂️ File Structure

```
local-to-global-hub/
├── index.html    ← HTML structure (all sections)
├── style.css     ← CSS Grid, design system, responsive breakpoints
├── script.js     ← Cart, currency converter, tracker, social proof
└── README.md     ← This file
```

---

## 🎨 Design System

- **Background:** `#F9F8F6` (Alabaster White)
- **Primary:** `#2D5A27` (Deep Forest Green)
- **Accent:** `#D4A373` (Sand Tan)
- **Headings:** Playfair Display (Google Fonts)
- **Body:** Montserrat (Google Fonts)

---

## 🚀 How to Run Locally

1. Download or clone this folder to your laptop
2. Open `index.html` in Google Chrome
3. Right-click → **Inspect** → **Console** tab to check for errors

No build tools or npm needed — pure HTML, CSS, and JavaScript.

---

## ☁️ Connect Firebase (Next Step)

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a project → Add Web App → Copy the config
3. Paste the `firebaseConfig` object at the top of `script.js`
4. Create a Firestore collection called `products` and add your items
5. Region: `asia-southeast1` (Singapore — fastest for PH)

---

## 🌐 Deploy to Vercel

```bash
# Push to GitHub first, then:
# vercel.com → New Project → Import from GitHub → Deploy
```

Your live URL will be: `your-name-hub.vercel.app`

---

## 👤 Developer

**BSIT Student** — Mati City, Davao Oriental, Philippines  
Built with 💚 to support local artisans go global.
