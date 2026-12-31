/* =========================================================
   FRESH BASKET – FRESH FRUIT STORE
   Interactive Frontend JavaScript
   ========================================================= */

"use strict";

// ================= PRODUCT CATALOG =================
const PRODUCTS = [
  {
    id: "apple",
    name: "Apple",
    subtitle: "Crisp Honeycrisp Apples",
    category: "fresh",
    categoryLabel: "Fresh Fruits",
    tags: ["fresh", "organic"],
    price: 4.99,
    originalPrice: 6.49,
    unit: "1 kg pack",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "banana",
    name: "Banana",
    subtitle: "Sweet Cavendish Bananas",
    category: "organic",
    categoryLabel: "Organic Fruits",
    tags: ["fresh", "organic"],
    price: 2.49,
    originalPrice: 3.29,
    unit: "1 dozen bunch",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "orange",
    name: "Orange",
    subtitle: "Juicy Navel Oranges",
    category: "fresh",
    categoryLabel: "Fresh Fruits",
    tags: ["fresh", "seasonal"],
    price: 3.99,
    originalPrice: 5.20,
    unit: "1 kg pack",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1609424572698-04d9d2e04954?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "mango",
    name: "Mango",
    subtitle: "Golden Alphonso Mangoes",
    category: "seasonal",
    categoryLabel: "Seasonal Fruits",
    tags: ["seasonal", "fresh"],
    price: 6.99,
    originalPrice: 8.99,
    unit: "1 kg (3–4 pcs)",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "grapes",
    name: "Grapes",
    subtitle: "Sweet Seedless Grapes",
    category: "fresh",
    categoryLabel: "Fresh Fruits",
    tags: ["fresh", "organic", "dry"],
    price: 4.49,
    originalPrice: 5.99,
    unit: "500 g punnet",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1571663716920-9fd87840c9ef?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "strawberry",
    name: "Strawberry",
    subtitle: "Farm-Fresh Red Strawberries",
    category: "organic",
    categoryLabel: "Organic Fruits",
    tags: ["organic", "seasonal"],
    price: 5.49,
    originalPrice: 7.49,
    unit: "400 g box",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "watermelon",
    name: "Watermelon",
    subtitle: "Seedless Sugar Baby Melon",
    category: "seasonal",
    categoryLabel: "Seasonal Fruits",
    tags: ["seasonal", "fresh"],
    price: 5.99,
    originalPrice: 7.50,
    unit: "1 whole (~3 kg)",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "pineapple",
    name: "Pineapple",
    subtitle: "Golden Sweet Pineapple",
    category: "seasonal",
    categoryLabel: "Seasonal Fruits",
    tags: ["seasonal", "combos"],
    price: 4.29,
    originalPrice: 5.80,
    unit: "1 whole fruit",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=700&q=80",
  },
];

// Special Combo Boxes (addable from Special Offers banner)
const COMBOS = {
  "combo-tropical": {
    id: "combo-tropical",
    name: "Tropical Sunshine Box",
    category: "combos",
    categoryLabel: "Fruit Combos",
    price: 19.99,
    originalPrice: 28.00,
    unit: "4 kg combo",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=700&q=80",
  },
  "combo-berry": {
    id: "combo-berry",
    name: "Berry & Orchard Combo",
    category: "combos",
    categoryLabel: "Fruit Combos",
    price: 18.50,
    originalPrice: 26.50,
    unit: "3.5 kg combo",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1547458095-8642c575ed1a?auto=format&fit=crop&w=700&q=80",
  },
};

const ALL_ITEMS = [...PRODUCTS, ...Object.values(COMBOS)];

// ================= STATE (with localStorage persistence) =================
let cart = JSON.parse(localStorage.getItem("freshBasketCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("freshBasketWishlist") || "[]");
let activeFilter = "all";

function saveState() {
  localStorage.setItem("freshBasketCart", JSON.stringify(cart));
  localStorage.setItem("freshBasketWishlist", JSON.stringify(wishlist));
}

function getDiscountPercent(price, originalPrice) {
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

function getItemById(id) {
  return ALL_ITEMS.find((item) => item.id === id);
}

// ================= DOM REFERENCES =================
const navbar = document.getElementById("navbar");
const productsGrid = document.getElementById("productsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const categoryCards = document.querySelectorAll(".category-card");
const cartCountEl = document.getElementById("cartCount");
const wishlistCountEl = document.getElementById("wishlistCount");
const cartSubtitle = document.getElementById("cartSubtitle");
const wishlistSubtitle = document.getElementById("wishlistSubtitle");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const wishlistItemsContainer = document.getElementById("wishlistItemsContainer");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartSavingsEl = document.getElementById("cartSavings");
const cartFooter = document.getElementById("cartFooter");

const backdrop = document.getElementById("backdrop");
const cartDrawer = document.getElementById("cartDrawer");
const wishlistDrawer = document.getElementById("wishlistDrawer");
const mobileDrawer = document.getElementById("mobileDrawer");

const searchModal = document.getElementById("searchModal");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

const authModal = document.getElementById("authModal");
const aboutModal = document.getElementById("aboutModal");
const toastContainer = document.getElementById("toastContainer");
const backToTopBtn = document.getElementById("backToTop");

// ================= TOAST NOTIFICATIONS =================
function showToast(message, variant = "green") {
  const toast = document.createElement("div");
  toast.className = `toast ${variant === "orange" ? "toast-orange" : ""}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-out");
    toast.addEventListener("animationend", () => toast.remove());
  }, 2600);
}

function animateBadge(el) {
  el.classList.remove("pop");
  void el.offsetWidth; // trigger reflow
  el.classList.add("pop");
}

// ================= RENDER PRODUCTS =================
function renderProducts(filter = "all") {
  activeFilter = filter;

  const filtered =
    filter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === filter || (p.tags && p.tags.includes(filter)));

  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty-filter-msg">
        <h3>More seasonal items arriving soon! 🌿</h3>
        <p>Try exploring our other fresh fruit categories or click <strong>All Fruits</strong>.</p>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = filtered
    .map((p) => {
      const discount = getDiscountPercent(p.price, p.originalPrice);
      const isFav = wishlist.includes(p.id);
      return `
        <article class="product-card" data-id="${p.id}">
          <div class="product-media">
            <span class="discount-badge">${discount}% OFF</span>
            <button
              class="wishlist-btn ${isFav ? "active" : ""}"
              data-wishlist-id="${p.id}"
              aria-label="${isFav ? "Remove from wishlist" : "Add to wishlist"}"
              title="${isFav ? "Remove from wishlist" : "Add to wishlist"}"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
            <img src="${p.image}" alt="${p.name} - ${p.subtitle}" loading="lazy" />
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span class="product-category-label">${p.categoryLabel}</span>
              <span class="product-rating" aria-label="Rated ${p.rating} out of 5">★ ${p.rating.toFixed(1)}</span>
            </div>
            <h3 class="product-title">${p.name}</h3>
            <p class="product-unit">${p.unit}</p>
            <div class="product-footer">
              <div class="price-wrap">
                <span class="price-current">$${p.price.toFixed(2)}</span>
                <span class="price-original">$${p.originalPrice.toFixed(2)}</span>
              </div>
              <button class="add-cart-btn" data-add-id="${p.id}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                Add
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function setActiveFilter(filter) {
  filterBtns.forEach((btn) => {
    const match = btn.dataset.filter === filter;
    btn.classList.toggle("active", match);
    btn.setAttribute("aria-selected", String(match));
  });
  renderProducts(filter);
}

// ================= CART FUNCTIONALITY =================
function addToCart(id) {
  const item = getItemById(id);
  if (!item) return;

  const existing = cart.find((entry) => entry.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }

  saveState();
  updateCartUI();
  animateBadge(cartCountEl);
  showToast(`🛒 Added ${item.name} to your basket!`);
}

function updateCartQty(id, delta) {
  const entry = cart.find((c) => c.id === id);
  if (!entry) return;

  entry.qty += delta;
  if (entry.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }

  saveState();
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  saveState();
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalItems;
  cartSubtitle.textContent = `${totalItems} item${totalItems === 1 ? "" : "s"} selected`;

  if (cart.length === 0) {
    cartFooter.classList.add("hidden");
    cartItemsContainer.innerHTML = `
      <div class="drawer-empty">
        <span>🧺</span>
        <strong>Your basket is empty</strong>
        <p>Add some juicy, farm-fresh fruits to get started!</p>
      </div>
    `;
    return;
  }

  cartFooter.classList.remove("hidden");
  let subtotal = 0;
  let originalTotal = 0;

  cartItemsContainer.innerHTML = cart
    .map((entry) => {
      const item = getItemById(entry.id);
      if (!item) return "";
      const lineTotal = item.price * entry.qty;
      subtotal += lineTotal;
      originalTotal += item.originalPrice * entry.qty;

      return `
        <div class="drawer-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="drawer-item-info">
            <h4>${item.name}</h4>
            <div class="drawer-item-price">$${lineTotal.toFixed(2)}</div>
            <div class="qty-controls">
              <button class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
              <span class="qty-value">${entry.qty}</span>
              <button class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button class="remove-btn" data-remove-cart="${item.id}" aria-label="Remove ${item.name}">Remove</button>
        </div>
      `;
    })
    .join("");

  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  cartSavingsEl.textContent = `$${Math.max(0, originalTotal - subtotal).toFixed(2)}`;
}

// ================= WISHLIST FUNCTIONALITY =================
function toggleWishlist(id) {
  const item = getItemById(id);
  if (!item) return;

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((w) => w !== id);
    showToast(`Removed ${item.name} from wishlist`, "orange");
  } else {
    wishlist.push(id);
    showToast(`❤️ Saved ${item.name} to wishlist!`);
  }

  saveState();
  updateWishlistUI();
  renderProducts(activeFilter);
  animateBadge(wishlistCountEl);
}

function updateWishlistUI() {
  wishlistCountEl.textContent = wishlist.length;
  wishlistSubtitle.textContent = `${wishlist.length} favorite fruit${wishlist.length === 1 ? "" : "s"}`;

  if (wishlist.length === 0) {
    wishlistItemsContainer.innerHTML = `
      <div class="drawer-empty">
        <span>💚</span>
        <strong>No favorites saved yet</strong>
        <p>Tap the heart icon on any fruit to save it for later.</p>
      </div>
    `;
    return;
  }

  wishlistItemsContainer.innerHTML = wishlist
    .map((id) => {
      const item = getItemById(id);
      if (!item) return "";
      return `
        <div class="drawer-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="drawer-item-info">
            <h4>${item.name}</h4>
            <div class="drawer-item-price">$${item.price.toFixed(2)}</div>
            <div class="qty-controls">
              <button class="add-cart-btn" data-add-id="${item.id}">Add to Cart</button>
            </div>
          </div>
          <button class="remove-btn" data-remove-wish="${item.id}" aria-label="Remove from wishlist">Remove</button>
        </div>
      `;
    })
    .join("");
}

// ================= SEARCH UI =================
function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const matches = q
    ? ALL_ITEMS.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          (item.subtitle && item.subtitle.toLowerCase().includes(q))
      )
    : PRODUCTS.slice(0, 6);

  if (matches.length === 0) {
    searchResults.innerHTML = `
      <div class="drawer-empty">
        <span>🔍</span>
        <strong>No fruits found for "${query}"</strong>
        <p>Try searching for Apple, Mango, Banana, or Organic.</p>
      </div>
    `;
    return;
  }

  searchResults.innerHTML = matches
    .map(
      (item) => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="drawer-item-info">
          <h4>${item.name}</h4>
          <div class="drawer-item-price">$${item.price.toFixed(2)} <small style="color:#6c7d70;font-weight:500;">• ${item.categoryLabel}</small></div>
        </div>
        <button class="add-cart-btn" data-add-id="${item.id}">Add</button>
      </div>
    `
    )
    .join("");
}

// ================= DRAWER & MODAL HELPERS =================
function closeAllOverlays() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  wishlistDrawer.classList.remove("open");
  wishlistDrawer.setAttribute("aria-hidden", "true");
  mobileDrawer.classList.remove("open");
  mobileDrawer.setAttribute("aria-hidden", "true");
  document.getElementById("mobileToggle").setAttribute("aria-expanded", "false");
  backdrop.classList.remove("active");

  [searchModal, authModal, aboutModal].forEach((m) => {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  });
  document.body.style.overflow = "";
}

function openDrawer(drawer) {
  closeAllOverlays();
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.classList.add("active");
  document.body.style.overflow = "hidden";
}

function openModal(modal) {
  closeAllOverlays();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

// ================= EVENT LISTENERS =================
// Filter pills
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => setActiveFilter(btn.dataset.filter));
});

// Category cards filter + smooth scroll to Shop
categoryCards.forEach((card) => {
  card.addEventListener("click", () => {
    const filter = card.dataset.filter;
    setActiveFilter(filter);
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });
});

// Delegated clicks for dynamic Add to Cart, Wishlist, and Cart Controls
document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add-id]");
  if (addBtn) {
    addToCart(addBtn.dataset.addId);
    return;
  }

  const comboBtn = e.target.closest("[data-combo-id]");
  if (comboBtn) {
    addToCart(comboBtn.dataset.comboId);
    return;
  }

  const wishBtn = e.target.closest("[data-wishlist-id]");
  if (wishBtn) {
    toggleWishlist(wishBtn.dataset.wishlistId);
    return;
  }

  const qtyBtn = e.target.closest("[data-qty-id]");
  if (qtyBtn) {
    updateCartQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
    return;
  }

  const removeCartBtn = e.target.closest("[data-remove-cart]");
  if (removeCartBtn) {
    removeFromCart(removeCartBtn.dataset.removeCart);
    return;
  }

  const removeWishBtn = e.target.closest("[data-remove-wish]");
  if (removeWishBtn) {
    toggleWishlist(removeWishBtn.dataset.removeWish);
    return;
  }
});

// Navbar action buttons
document.getElementById("cartOpenBtn").addEventListener("click", () => openDrawer(cartDrawer));
document.getElementById("cartCloseBtn").addEventListener("click", closeAllOverlays);

document.getElementById("wishlistOpenBtn").addEventListener("click", () => openDrawer(wishlistDrawer));
document.getElementById("wishlistCloseBtn").addEventListener("click", closeAllOverlays);

document.getElementById("searchOpenBtn").addEventListener("click", () => {
  openModal(searchModal);
  renderSearchResults(searchInput.value);
  setTimeout(() => searchInput.focus(), 120);
});
document.getElementById("searchCloseBtn").addEventListener("click", closeAllOverlays);
searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));

// Mobile menu
document.getElementById("mobileToggle").addEventListener("click", () => {
  openDrawer(mobileDrawer);
  document.getElementById("mobileToggle").setAttribute("aria-expanded", "true");
});
document.getElementById("mobileCloseBtn").addEventListener("click", closeAllOverlays);
document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", closeAllOverlays);
});

// Auth modal
document.getElementById("authOpenBtn").addEventListener("click", () => openModal(authModal));
document.getElementById("mobileAuthBtn").addEventListener("click", () => openModal(authModal));
document.getElementById("authCloseBtn").addEventListener("click", closeAllOverlays);

document.querySelectorAll(".auth-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const isLogin = tab.dataset.tab === "login";
    document.getElementById("loginForm").classList.toggle("hidden", !isLogin);
    document.getElementById("signupForm").classList.toggle("hidden", isLogin);
  });
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  if (!email) return;
  closeAllOverlays();
  showToast(`🎉 Welcome back, ${email.split("@")[0]}!`);
  e.target.reset();
});

document.getElementById("signupForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  if (!name) return;
  closeAllOverlays();
  showToast(`🍓 Account created! Welcome, ${name}!`);
  e.target.reset();
});

// About modal
document.getElementById("learnMoreBtn").addEventListener("click", () => openModal(aboutModal));
document.getElementById("aboutCloseBtn").addEventListener("click", closeAllOverlays);
document.getElementById("aboutShopBtn").addEventListener("click", () => {
  closeAllOverlays();
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});

// Close overlays on backdrop / modal outside click / Escape key
backdrop.addEventListener("click", closeAllOverlays);
[searchModal, authModal, aboutModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeAllOverlays();
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllOverlays();
});

// Checkout button (demo frontend flow)
document.getElementById("checkoutBtn").addEventListener("click", () => {
  const total = cartSubtotalEl.textContent;
  cart = [];
  saveState();
  updateCartUI();
  closeAllOverlays();
  showToast(`✅ Order placed for ${total}! Thank you for shopping fresh!`);
});

// Newsletter form
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("newsletterEmail");
  const email = input.value.trim();
  if (!email || !email.includes("@")) {
    showToast("Please enter a valid email address.", "orange");
    input.focus();
    return;
  }
  showToast("🌿 You're subscribed! Check your inbox for 15% off.");
  input.value = "";
});

// ================= STICKY NAVBAR, SCROLL SPY & BACK TO TOP =================
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  navbar.classList.toggle("scrolled", scrollY > 12);
  backToTopBtn.classList.toggle("visible", scrollY > 420);

  let current = "home";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 130;
    if (scrollY >= top) current = sec.getAttribute("id");
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ================= SCROLL REVEAL ANIMATIONS =================
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ================= SPECIAL OFFER COUNTDOWN TIMER =================
let remainingSeconds = 8 * 3600 + 42 * 60 + 19;
const countHours = document.getElementById("countHours");
const countMins = document.getElementById("countMins");
const countSecs = document.getElementById("countSecs");

function updateCountdown() {
  if (remainingSeconds <= 0) remainingSeconds = 12 * 3600;
  const hrs = Math.floor(remainingSeconds / 3600);
  const mins = Math.floor((remainingSeconds % 3600) / 60);
  const secs = remainingSeconds % 60;
  countHours.textContent = String(hrs).padStart(2, "0");
  countMins.textContent = String(mins).padStart(2, "0");
  countSecs.textContent = String(secs).padStart(2, "0");
  remainingSeconds -= 1;
}

setInterval(updateCountdown, 1000);

// ================= INITIALIZE =================
renderProducts("all");
updateCartUI();
updateWishlistUI();
updateCountdown();
