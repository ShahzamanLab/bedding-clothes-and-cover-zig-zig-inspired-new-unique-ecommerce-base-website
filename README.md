# Nexsurre — Home Textiles E-Commerce Website

A modern, multi-page static e-commerce website for **Nexsurre**, selling premium bed sheets, pillow covers, and blackout curtains. Products are sold in **value bundles of 5 and 10**. Built with plain HTML, CSS, and vanilla JavaScript — no frameworks required.

---

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Product Catalog](#product-catalog)
4. [Pages & Structure](#pages--structure)
5. [How the Cart Works](#how-the-cart-works)
6. [Product Variants](#product-variants)
7. [Design System](#design-system)
8. [File Structure](#file-structure)
9. [Getting Started](#getting-started)
10. [Customization Guide](#customization-guide)
11. [Browser Support](#browser-support)
12. [Notes & Limitations](#notes--limitations)

---

## Overview

Nexsurre is a fully client-side storefront. All product data lives in `js/app.js`. The cart is stored in the browser’s `localStorage`, so it persists across page reloads on the same device.

**Core categories:**
- **Bed Sheets** — Egyptian cotton fitted sheets, microfiber packs, extra-deep split king sets
- **Pillow Covers** — Egyptian cotton percale and soft cotton pillowcases
- **Curtains** — 100% blackout linen-look and solid panels, plus geometric designs

Every product supports:
- Multiple **colors**
- Multiple **sizes**
- **Bundle options** (Pack of 5 / Pack of 10) with different prices

---

## Features

| Feature | Description |
|--------|-------------|
| Product catalog | 8 products across sheets, pillow covers, and curtains |
| Bundle pricing | Pack of 5 and Pack of 10 with distinct prices |
| Color & size selectors | On every product detail page |
| Image gallery | 2 images per product with thumbnail switcher |
| Shopping cart | Add / remove / quantity controls; persists in localStorage |
| Free shipping bar | Progress toward $99 free-shipping threshold |
| Shop filters | Filter by category (All / Sheets / Pillow Covers / Curtains) |
| Sort options | Featured, Price low→high, Price high→low, Name |
| Responsive layout | Desktop, tablet, and mobile |
| Checkout page | Order summary + form (demo only — no real payment processing) |
| Policy pages | Shipping, Refunds, Privacy, Terms |
| Fabric guide (Home) | Interactive tabs: Egyptian Cotton, Microfiber, Percale, Blackout |
| Enhanced footer | Zigzag top edge, payment badges (Visa, Mastercard, Amex, PayPal, Discover), no social icons |

---

## Product Catalog

### Bed Sheets

| ID | Name | Default Price (Pack of 5) | Pack of 10 | Brand |
|----|------|---------------------------|------------|-------|
| `p1` | Egyptian Cotton Fitted Sheet 1000TC | $200 | $380 | Good Sleep Bedding |
| `p2` | Twin Fitted Sheet Bundle (Microfiber) | $75 | $140 | Biloban |
| `p3` | Extra Deep Split King Sheet Set (7-Piece) | $170 | $320 | Nestl |

### Pillow Covers

| ID | Name | Default Price (Pack of 5) | Pack of 10 | Brand |
|----|------|---------------------------|------------|-------|
| `p4` | Egyptian Cotton Percale Pillow Covers (King 4-Pack) | $200 | $380 | BlissBay Weave |
| `p5` | Cotton King Pillowcases Set of 2 | $50 | $95 | Sunflower |

### Curtains

| ID | Name | Default Price (Pack of 5) | Pack of 10 | Brand |
|----|------|---------------------------|------------|-------|
| `p6` | 100% Blackout Linen Curtains 84" | $140 | $260 | H.VERSAILTEX |
| `p7` | Blackout Curtains 2 Panels 40×63" | $50 | $95 | MIULEE |
| `p8` | Modern Geometric Blackout Curtains 63" | $175 | $330 | GICDSU |

Prices shown on listing cards are the **Pack of 5** price. On the product detail page the customer can switch to Pack of 10 and the displayed price updates.

---

## Pages & Structure

| File | Purpose |
|------|---------|
| `index.html` | Home — hero, fabric guide, **all products listed**, room pins, offers, news |
| `shop.html` | Full catalog with category filters and sorting |
| `product.html` | Single product detail page (gallery, color, size, bundle, related products) |
| `checkout.html` | Checkout form + order summary |
| `about.html` | Brand story |
| `contact.html` | Contact form / info |
| `shipping.html` | Shipping & fulfillment policy |
| `refund.html` | Returns & refunds policy |
| `privacy.html` | Privacy policy |
| `terms.html` | Terms & conditions |

Shared assets:
- `css/styles.css` — base layout, components, footer, product cards, PDP
- `css/enhance.css` — refinements, shop grid sizing, home-specific styles
- `js/app.js` — product data, cart logic, product cards, global UI (header, mobile menu, toast)
- `media/` — product images, hero, decorative assets

---

## How the Cart Works

1. **Storage**  
   - `localStorage` key `nexsurre_cart` → `{ productId: quantity }`  
   - `localStorage` key `nexsurre_cart_prices` → `{ productId: unitPrice }` (supports pack-of-10 price override)

2. **Adding from listing cards**  
   Uses the product’s base (Pack of 5) price.

3. **Adding from product detail page**  
   Uses the currently selected bundle price (`selectedPackPrice`).

4. **Cart drawer**  
   Opened from the header cart button. Shows line items, quantity steppers, subtotal, and free-shipping progress.

5. **Checkout**  
   Reads the same cart + price map and displays an order summary. Submitting the form clears the cart (demo behavior only).

---

## Product Variants

On `product.html` each product can define:

```js
colors: ["White", "Grey", ...],
sizes: ["Twin XL", "Queen", ...],
packs: [
  { label: "Pack of 5", qty: 5, price: 200 },
  { label: "Pack of 10", qty: 10, price: 380 }
],
images: ["media/product1-1.jpg", "media/product1-2.jpg"]
```

Selectors update the UI. Changing the **Bundle** updates the large price. Color and size are visual/selection only (not stored as separate SKUs in this version).

---

## Design System

- **Fonts**: Bricolage Grotesque (headings), Figtree (body) — loaded from Google Fonts  
- **Primary navy**: `#141a33` / `#2b3a67`  
- **Accent gold**: `#e3b565`  
- **Purple / teal accents** for interactive states  
- Product grid: **3 columns** on desktop (larger cards), 2 on tablet, 1 on mobile  
- Footer: zigzag top edge, bold labels, payment method badges  

---

## File Structure

```
nexsurre-website/
├── index.html
├── shop.html
├── product.html
├── checkout.html
├── about.html
├── contact.html
├── shipping.html
├── refund.html
├── privacy.html
├── terms.html
├── README.md
├── css/
│   ├── styles.css
│   └── enhance.css
├── js/
│   └── app.js          ← product data + cart + shared UI
└── media/
    ├── product1-1.jpg … product5-2.jpg
    ├── curtain1-1.png … curtain3-2.jpg
    └── (heroes, icons, decorative images)
```

---

## Getting Started

1. **Unzip** the project folder.
2. Open `index.html` in a modern browser  
   **or** serve the folder with any static server:

```bash
# Python
python3 -m http.server 8080

# Node (if you have npx)
npx serve .
```

3. Visit `http://localhost:8080` (or the port you chose).

No build step, no npm install, no backend required.

---

## Customization Guide

### Add or edit a product

Open `js/app.js` and edit the `products` array:

```js
{
  id: "p9",
  name: "Your Product Name",
  price: 99,                    // Pack of 5 price (listing price)
  was: 129,                     // optional compare-at
  img: "media/your-main.jpg",
  images: ["media/your-main.jpg", "media/your-alt.jpg"],
  category: "sheets",           // sheets | pillow-covers | curtains
  desc: "Full description…",
  colors: ["White", "Grey"],
  sizes: ["Twin", "Queen"],
  packs: [
    { label: "Pack of 5", qty: 5, price: 99 },
    { label: "Pack of 10", qty: 10, price: 180 }
  ],
  brand: "Brand Name",
  material: "100% Cotton",
  rating: 4.5,
  reviews: 120
}
```

Place image files in `media/` and reference them with relative paths.

### Change free-shipping threshold

Search for `99` in `js/app.js` (cart drawer free-shipping message) and update the number in both the calculation and the display text.

### Update footer contact

Footer HTML is repeated in every page. Search for `support@nexsurre.com` or `(+021) 345 678 910` and replace as needed, or extract the footer into a shared include if you later move to a templating setup.

### Home page product list

The home page currently renders **all** products:

```js
grid.innerHTML = products.map(p => productCard(p)).join("");
```

To show only a subset again, change to e.g. `products.slice(0, 6)`.

---

## Browser Support

- Chrome, Firefox, Safari, Edge (latest versions)
- Uses CSS Grid, Flexbox, `localStorage`, and modern ES6+ JavaScript
- Mobile-friendly (responsive breakpoints around 900px and 560px)

---

## Notes & Limitations

- **No real payments** — checkout is a front-end demo. Integrate Stripe, PayPal, or your preferred gateway for production.
- **No backend inventory** — stock and orders are not tracked server-side.
- **Color/size not SKU-based** — selection is shown in the UI but the cart stores product ID + quantity + optional pack price only.
- **Images** are product photography provided for this demo; replace with your own licensed assets for commercial use.
- **Categories** “Cushions” still appear in some navigation links for completeness, but the current catalog only contains sheets, pillow covers, and curtains.

---

## Quick Reference — Key Files

| Task | File |
|------|------|
| Change products / prices / packs | `js/app.js` |
| Change layout, cards, footer look | `css/styles.css` + `css/enhance.css` |
| Home page sections | `index.html` |
| Product detail page logic | `product.html` (inline script) + `js/app.js` |
| Shop filters & sort | `shop.html` |

---

**Nexsurre** — Soft, durable home textiles. Packs of 5 and 10. Free shipping over $99.
'''