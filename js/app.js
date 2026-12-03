/* Nexsurre multi-page app — cart, products, interactions */

const products = [
  {
    id: "p1",
    name: "Egyptian Cotton Fitted Sheet 1000TC",
    price: 200,
    was: 250,
    img: "media/product1-1.jpg",
    images: ["media/product1-1.jpg", "media/product1-2.jpg"],
    category: "sheets",
    desc: "Hotel-Style Luxury Every Night: Elevate your bedroom with Good Sleep Bedding 100% Egyptian Cotton Twin XL fitted sheet. 1000 thread count sateen weave offers silky smooth texture and refined appearance. Deep pockets fit mattresses up to 16 inches for a perfect tailored fit. Soft, breathable long-staple cotton.",
    colors: ["White"],
    sizes: ["Twin XL"],
    packs: [
      { label: "Pack of 5", qty: 5, price: 200 },
      { label: "Pack of 10", qty: 10, price: 380 }
    ],
    brand: "Good Sleep Bedding",
    material: "100% Long Staple Egyptian Cotton",
    rating: 4.3,
    reviews: 462
  },
  {
    id: "p2",
    name: "Twin Fitted Sheet Bundle (Microfiber)",
    price: 75,
    was: 99,
    img: "media/product2-1.webp",
    images: ["media/product2-1.webp", "media/product2-2.jpg"],
    category: "sheets",
    desc: "Super soft microfiber twin fitted sheets with deep pockets up to 14\". 360° elastic all around for a secure fit on oversized mattresses. Shrinkage & stain resistant, wrinkle free and easy care. Machine washable. Perfect everyday sheets in neutral grey.",
    colors: ["Grey", "Black", "Navy Blue", "Pink", "White"],
    sizes: ["Twin", "Twin XL", "Short Queen", "Queen", "Hospital Bed"],
    packs: [
      { label: "Pack of 5", qty: 5, price: 75 },
      { label: "Pack of 10", qty: 10, price: 140 }
    ],
    brand: "Biloban",
    material: "Microfiber",
    rating: 4.4,
    reviews: 1178
  },
  {
    id: "p3",
    name: "Extra Deep Split King Sheet Set (7-Piece)",
    price: 170,
    was: 200,
    img: "media/product3-1.webp",
    images: ["media/product3-1.webp", "media/product3-2.jpg"],
    category: "sheets",
    desc: "Nestl Extra Deep Split King Sheet Set — 7 piece breathable & cooling sheets. Includes 2 extra deep pocket fitted sheets, 1 flat sheet, and 4 pillow cases. Fits mattresses 18-24 inches deep. Super soft premium microfiber, double-brushed for ultimate comfort. Wrinkle free, fade resistant, OEKO-Tex certified.",
    colors: ["Off White", "White", "Beige Cream", "Dark Gray", "Grey", "Linen", "Silver Light Gray", "Taupe Sand", "Chocolate Brown", "Black", "Stone Blue", "Sage Green", "Navy Blue"],
    sizes: ["Split King", "King", "California King", "Queen", "Full", "Twin XL", "Twin"],
    packs: [
      { label: "Pack of 5", qty: 5, price: 170 },
      { label: "Pack of 10", qty: 10, price: 320 }
    ],
    brand: "Nestl",
    material: "100% Microfiber",
    rating: 4.6,
    reviews: 13057
  },
  {
    id: "p4",
    name: "Egyptian Cotton Percale Pillow Covers (King 4-Pack)",
    price: 200,
    was: 240,
    img: "media/product4-1.webp",
    images: ["media/product4-1.webp", "media/product4-2.jpg"],
    category: "pillow-covers",
    desc: "BlissBay 100% Egyptian Cotton Percale Pillow Covers. King size 40\"L x 20\"W. Crisp percale weave, breathable, shrink & wrinkle resistant. Envelope closure. Gentle on skin & hair. Soft, classic percale feel for cool, comfortable sleep.",
    colors: ["Silver", "White", "Grey"],
    sizes: ["King", "Queen", "Standard"],
    packs: [
      { label: "Pack of 5 (20 covers)", qty: 5, price: 200 },
      { label: "Pack of 10 (40 covers)", qty: 10, price: 380 }
    ],
    brand: "BlissBay Weave",
    material: "100% Egyptian Cotton Percale",
    rating: 4.2,
    reviews: 14
  },
  {
    id: "p5",
    name: "Cotton King Pillowcases Set of 2",
    price: 50,
    was: 65,
    img: "media/product5-1.jpg",
    images: ["media/product5-1.jpg", "media/product5-2.jpg"],
    category: "pillow-covers",
    desc: "Sunflower King Pillowcases Set of 2, 100% Cotton. 20×40 inches. Soft and breathable, OEKO-TEX Certified. Bright white classic pillowcases that stay comfortable night after night. Easy care and durable.",
    colors: ["Bright White", "Ivory", "Light Grey", "Navy"],
    sizes: ["King", "Queen", "Standard"],
    packs: [
      { label: "Pack of 5 (10 cases)", qty: 5, price: 50 },
      { label: "Pack of 10 (20 cases)", qty: 10, price: 95 }
    ],
    brand: "Sunflower",
    material: "100% Cotton",
    rating: 4.5,
    reviews: 8738
  },
  {
    id: "p6",
    name: "100% Blackout Linen Curtains 84\"",
    price: 140,
    was: 175,
    img: "media/curtain1-1.png",
    images: ["media/curtain1-1.png", "media/curtain1-2.png"],
    category: "curtains",
    desc: "H.VERSAILTEX 100% Blackout Linen Curtains. Total blackout drapes with room-darkening thermal insulation. Soft linen-look texture, grommet top, GRS certified. Each panel 52\"W x 84\"L. Perfect for bedrooms and living rooms. Sold as 2 panels per set.",
    colors: ["Natural", "Beige", "Grey", "White", "Charcoal"],
    sizes: ['52"W x 84"L', '52"W x 63"L', '52"W x 95"L', '52"W x 108"L'],
    packs: [
      { label: "Pack of 5 sets", qty: 5, price: 140 },
      { label: "Pack of 10 sets", qty: 10, price: 260 }
    ],
    brand: "H.VERSAILTEX",
    material: "Linen-look Polyester (100% Blackout)",
    rating: 4.6,
    reviews: 26306
  },
  {
    id: "p7",
    name: "Blackout Curtains 2 Panels 40x63\"",
    price: 50,
    was: 70,
    img: "media/curtain2-1.png",
    images: ["media/curtain2-1.png", "media/curtain2-2.png"],
    category: "curtains",
    desc: "MIULEE Blackout Curtains for Bedroom — 2 panels, 40\" x 63\" long. Thermal insulated, room darkening, noise reducing grommet drapes. Solid black (and other colors available). Light-blocking window treatments ideal for bedrooms and living rooms.",
    colors: ["Black", "White", "Beige", "Grey", "Navy", "Burgundy", "Olive", "Pink", "Teal", "Red"],
    sizes: ['40"W x 63"L', '40"W x 84"L', '52"W x 63"L', '52"W x 84"L'],
    packs: [
      { label: "Pack of 5 sets", qty: 5, price: 50 },
      { label: "Pack of 10 sets", qty: 10, price: 95 }
    ],
    brand: "MIULEE",
    material: "Polyester (Blackout)",
    rating: 4.5,
    reviews: 8339
  },
  {
    id: "p8",
    name: "Modern Geometric Blackout Curtains 63\"",
    price: 175,
    was: 220,
    img: "media/curtain3-1.jpg",
    images: ["media/curtain3-1.jpg", "media/curtain3-2.jpg"],
    category: "curtains",
    desc: "95% Blackout Curtains with modern abstract geometric pattern in black, grey and white. 2-panel set, 52\"W x 63\"L. Insulated room-darkening window drapes for living room or bedroom. Stylish geometric design that also blocks light effectively.",
    colors: ["Black/Grey/White Geometric"],
    sizes: ['52"W x 63"L', '52"W x 84"L', '52"W x 95"L'],
    packs: [
      { label: "Pack of 5 sets", qty: 5, price: 175 },
      { label: "Pack of 10 sets", qty: 10, price: 330 }
    ],
    brand: "GICDSU",
    material: "Polyester (95% Blackout)",
    rating: 4.7,
    reviews: 31
  }
];

let cart = JSON.parse(localStorage.getItem("nexsurre_cart") || "{}");
// cart format: { id: qty } for simple adds, or we store price override in cartPrices
let cartPrices = JSON.parse(localStorage.getItem("nexsurre_cart_prices") || "{}");
let toastTimer = null;

function money(n) { return "$" + Number(n).toFixed(2); }
function count() { return Object.values(cart).reduce((a, b) => a + b, 0); }
function linePrice(id) {
  const p = products.find(x => x.id === id);
  return cartPrices[id] != null ? cartPrices[id] : (p ? p.price : 0);
}
function subtotal() {
  return Object.keys(cart).reduce((sum, id) => sum + (cart[id] || 0) * linePrice(id), 0);
}
function saveCart() {
  localStorage.setItem("nexsurre_cart", JSON.stringify(cart));
  localStorage.setItem("nexsurre_cart_prices", JSON.stringify(cartPrices));
  updateCartHeader();
}

function showToast(msg) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.style.display = "none"; }, 2200);
}

function updateCartHeader() {
  const c = document.getElementById("cartCount");
  const t = document.getElementById("cartTotal");
  if (c) c.textContent = count();
  if (t) t.textContent = money(subtotal());
}

function addToCart(id, qty = 1, customPrice = null) {
  cart[id] = (cart[id] || 0) + qty;
  if (customPrice != null) cartPrices[id] = customPrice;
  else if (cartPrices[id] == null) {
    const p = products.find(x => x.id === id);
    if (p) cartPrices[id] = p.price;
  }
  saveCart();
  showToast(((products.find(p => p.id === id) || {}).name || "Item") + " added to cart");
  const btn = document.querySelector(`[data-add="${id}"]`);
  if (btn) {
    btn.style.transform = "scale(0.95)";
    setTimeout(() => btn.style.transform = "", 150);
  }
}

function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) {
    delete cart[id];
    delete cartPrices[id];
  }
  saveCart();
  renderCartDrawer();
  if (typeof renderCheckout === "function") renderCheckout();
}

function openCart() {
  const ui = document.getElementById("cartUI");
  if (!ui) return;
  ui.classList.add("open");
  ui.style.display = "block";
  renderCartDrawer();
  document.body.style.overflow = "hidden";
}

function closeCart() {
  const ui = document.getElementById("cartUI");
  if (!ui) return;
  ui.classList.remove("open");
  ui.style.display = "none";
  document.body.style.overflow = "";
}

function renderCartDrawer() {
  const body = document.getElementById("cartBody");
  if (!body) return;
  const items = products.filter(p => cart[p.id]);
  if (!items.length) {
    body.innerHTML = `
      <p style="color:var(--muted);text-align:center;padding:30px 0">Your cart is empty.</p>
      <div class="drawer-actions">
        <button class="btn btn-line" id="continueEmpty">Continue shopping</button>
      </div>`;
    document.getElementById("continueEmpty")?.addEventListener("click", closeCart);
    return;
  }
  const left = Math.max(0, 99 - subtotal());
  const ship = `<div class="ship">${left ? `Add <b>${money(left)}</b> more for free shipping` : "You’ve unlocked <b>free shipping</b>"}<div class="ship-bar"><i style="width:${Math.min(100, subtotal() / 99 * 100)}%"></i></div></div>`;
  body.innerHTML = ship + items.map(p => `
    <div class="line">
      <img src="${p.img}" alt="${p.name}" />
      <div style="flex:1">
        <strong>${p.name}</strong>
        <div style="color:var(--purple);font-weight:600;margin:2px 0">${money(linePrice(p.id))}</div>
        <div class="qty">
          <button data-dec="${p.id}" aria-label="Decrease">−</button>
          <span>${cart[p.id]}</span>
          <button data-inc="${p.id}" aria-label="Increase">+</button>
        </div>
      </div>
    </div>`).join("") + `
    <div class="subtotal"><span>Subtotal</span><span>${money(subtotal())}</span></div>
    <div class="drawer-actions">
      <button class="btn btn-line" id="continueBtn">Continue shopping</button>
      <a class="btn" href="checkout.html" id="goCheckout">Checkout</a>
    </div>`;

  body.querySelectorAll("[data-dec]").forEach(b => b.addEventListener("click", () => changeQty(b.dataset.dec, -1)));
  body.querySelectorAll("[data-inc]").forEach(b => b.addEventListener("click", () => changeQty(b.dataset.inc, 1)));
  document.getElementById("continueBtn")?.addEventListener("click", closeCart);
}

/* Product card HTML helper */
function productCard(p, showBadge = true) {
  const discount = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  return `
    <article class="card reveal">
      <a href="product.html?id=${p.id}" class="card-media">
        ${showBadge && discount ? `<span class="badge">-${discount}%</span>` : ""}
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
      </a>
      <div class="card-body">
        <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <div class="price">
          <strong>${money(p.price)}</strong>
          ${p.was ? `<s>${money(p.was)}</s>` : ""}
          <span style="font-size:12px;color:var(--muted);display:block">from Pack of 5</span>
        </div>
        <button class="btn" data-add="${p.id}">Add to Cart</button>
      </div>
    </article>`;
}

/* Scroll reveal */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach(el => io.observe(el));
}

/* Header scroll state */
function initHeader() {
  const head = document.querySelector(".head");
  if (!head) return;
  const onScroll = () => {
    head.classList.toggle("scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* Mobile menu */
function initMobile() {
  const burger = document.getElementById("burger");
  const panel = document.getElementById("mobilePanel");
  if (!burger || !panel) return;
  burger.addEventListener("click", () => {
    panel.classList.toggle("open");
    burger.setAttribute("aria-expanded", panel.classList.contains("open"));
  });
  panel.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => panel.classList.remove("open"));
  });
}

/* Global click handlers */
document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) {
    e.preventDefault();
    addToCart(add.dataset.add);
  }
  if (e.target.closest("#openCart") || e.target.closest(".cart-btn")) {
    e.preventDefault();
    openCart();
  }
  if (e.target.id === "cartScrim" || e.target.closest("#closeCart")) {
    closeCart();
  }
});

document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });

/* Init on DOM ready */
document.addEventListener("DOMContentLoaded", () => {
  updateCartHeader();
  initReveal();
  initHeader();
  initMobile();

  // Highlight active nav
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach(a => {
    const page = a.getAttribute("data-nav");
    if (
      (page === "home" && (path === "" || path === "index.html")) ||
      (page === "shop" && (path === "shop.html" || path === "product.html")) ||
      (page === "about" && path === "about.html") ||
      (page === "contact" && path === "contact.html") ||
      (page === "checkout" && path === "checkout.html")
    ) {
      a.classList.add("active");
    }
  });
});
