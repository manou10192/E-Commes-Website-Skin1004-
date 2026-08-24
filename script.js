/* ============================================================
   FIREBASE
============================================================ */

const firebaseConfig = {
  apiKey: "AIzaSyBTs_EY4DfQkNUZWqjJQcEeD_wfHbAsWMk",
  authDomain: "natural-rice.firebaseapp.com",
  databaseURL:
    "https://natural-rice-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "natural-rice",
  storageBucket: "natural-rice.firebasestorage.app",
  messagingSenderId: "477873263842",
  appId: "1:477873263842:web:408768d7ab0bc18ed0babb",
  measurementId: "G-RX423YL7CV",
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

/* ============================================================
   ADMIN CONFIGURATION
============================================================ */

const ADMIN_EMAILS = ["loymanou9@gmail.com"];

/* ============================================================
   CONSTANTS
============================================================ */

const ABA_PAYMENT_URL = "https://pay.ababank.com/oRF8/esazd4jb";
const TELEGRAM_USERNAME = "ur2lipp_nou";

/* ============================================================
   DEFAULT SITE CONTENT
============================================================ */

const DEFAULT_CONTENT = {
  promo:
    "Free Delivery on orders over $30 | 10% OFF first order | Code: HELLO10",
  brandName: "Skin1004",
  brandTagline: "COSMETICS · SKINCARE",
  heroBadge: "Thoughtfully Made · Beautifully Simple",
  heroTitle: "Your skin, beautifully cared for.",
  heroDescription:
    "Elevated skincare essentials created for everyday rituals, healthy-looking skin, and that effortless natural glow.",
  // heroImage: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1400&q=85",
  footerBrand: "Skin1004",
  footerStory:
    "Modern skincare for simple rituals, healthy-looking skin, and the quiet luxury of taking care of yourself.",
};

/* ============================================================
   DEFAULT PRODUCTS
============================================================ */

const DEFAULT_PRODUCTS = [
  {
    id: "radiance-serum",
    name: "Radiance Vitamin C Serum",
    category: "Serum",
    tag: "BEST SELLER",
    price: 42,
    rating: 4.9,
    reviews: 128,
    stock: true,
    description:
      "A potent antioxidant serum with vitamin C and botanical extracts for a radiant glow.",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "cloud-moisturizer",
    name: "Cloud Skin Moisturizer",
    category: "Moisturizer",
    tag: "CRUELTY-FREE",
    price: 36,
    rating: 4.8,
    reviews: 96,
    stock: true,
    description:
      "Ultra-hydrating airy cream designed to lock in deep moisture and restore skin barrier.",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "velvet-lip-tint",
    name: "Velvet Lip Tint",
    category: "Lip Care",
    tag: "BEST SELLER",
    price: 24,
    rating: 4.9,
    reviews: 214,
    stock: true,
    description:
      "Silky-smooth matte lip tint providing vivid color with long-lasting hydration.",
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "daily-shield-spf",
    name: "Daily Shield SPF 50",
    category: "Sunscreen",
    tag: "DERM TESTED",
    price: 29,
    rating: 4.9,
    reviews: 182,
    stock: true,
    description:
      "Lightweight, non-greasy UV sunscreen that absorbs fast leaving zero white cast.",
    image:
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "pure-balance-cleanser",
    name: "Pure Balance Cleansing Gel",
    category: "Cleanser",
    tag: "NEW",
    price: 27,
    rating: 4.7,
    reviews: 84,
    stock: true,
    description:
      "Gentle purifying cleanser with pH-balanced botanicals to wash away impurities.",
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "rose-glow-mask",
    name: "Rose Glow Sleeping Mask",
    category: "Mask",
    tag: "GLOW",
    price: 34,
    rating: 4.8,
    reviews: 73,
    stock: true,
    description:
      "Overnight jelly treatment packed with rose water for plumper, softer skin by morning.",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "peptide-firming-cream",
    name: "Peptide Firming Cream",
    category: "Anti-Aging",
    tag: "LUXURY PICK",
    price: 49,
    rating: 4.9,
    reviews: 65,
    stock: true,
    description:
      "Rich restorative peptide cream to support skin elasticity and firmness.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "botanical-calm-oil",
    name: "Botanical Calm Facial Oil",
    category: "Serum",
    tag: "FAN FAVORITE",
    price: 38,
    rating: 4.9,
    reviews: 110,
    stock: true,
    description:
      "Pure botanical face oil that calms sensitivity while giving a glass-skin finish.",
    image:
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=85",
  },
];

/* ============================================================
   APPLICATION STATE
============================================================ */

let products = [...DEFAULT_PRODUCTS];
let cart = JSON.parse(localStorage.getItem("glow_cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("glow_wishlist") || "[]");

let siteContent = { ...DEFAULT_CONTENT };

let currentFilter = "All";
let currentRoutine = "morning";

let isAdmin = false;
let currentUser = null;

let quizQuestion = 0;
let quizAnswer = null;

/* ============================================================
   HELPERS
============================================================ */

function $(id) {
  return document.getElementById(id);
}

function money(value) {
  return "$" + Number(value || 0).toFixed(2);
}

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className =
    "toast bg-charcoal text-white rounded-xl px-4 py-3 text-xs shadow-xl";
  toast.textContent = message;

  $("toastContainer").appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function saveLocalState() {
  localStorage.setItem("glow_cart", JSON.stringify(cart));
  localStorage.setItem("glow_wishlist", JSON.stringify(wishlist));
}

function refreshIcons() {
  if (window.lucide) {
    lucide.createIcons();
  }
}

/* ============================================================
   FIREBASE CONTENT
============================================================ */

async function loadSiteContent() {
  try {
    const snap = await db.collection("site_content").doc("homepage").get();
    if (snap.exists) {
      siteContent = {
        ...DEFAULT_CONTENT,
        ...snap.data(),
      };
      applySiteContent();
    }
  } catch (error) {
    console.warn("Firestore content unavailable:", error);
    applySiteContent();
  }
}

async function loadProducts() {
  try {
    const snap = await db.collection("cosmetics_products").get();
    if (!snap.empty) {
      products = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
    }
  } catch (error) {
    console.warn("Firestore products unavailable. Using mock products.", error);
  }
  renderProducts();
}

/* ============================================================
   APPLY CMS CONTENT
============================================================ */

function applySiteContent() {
  document.querySelectorAll("[data-content-key]").forEach((element) => {
    const key = element.dataset.contentKey;
    if (!siteContent[key]) return;

    if (element.tagName === "IMG") {
      element.src = siteContent[key];
    } else {
      element.textContent = siteContent[key];
    }
  });

  document.title = siteContent.brandName + " — " + siteContent.brandTagline;
}

/* ============================================================
   ADMIN MODE
============================================================ */

function openAdminLogin() {
  $("adminLoginModal")?.classList.remove("hidden");
}

function closeAdminLogin() {
  $("adminLoginModal")?.classList.add("hidden");
}

async function adminLogin(event) {
  event.preventDefault();
  const email = $("adminEmail").value.trim().toLowerCase();
  const password = $("adminPassword").value;
  const errorElement = $("adminLoginError");

  errorElement.classList.add("hidden");

  if (!ADMIN_EMAILS.includes(email)) {
    errorElement.textContent =
      "This email is not authorized for the admin CMS.";
    errorElement.classList.remove("hidden");
    return;
  }

  try {
    const credential = await auth.signInWithEmailAndPassword(email, password);
    currentUser = credential.user;
    enableAdminMode();
    closeAdminLogin();
    showToast("Live CMS enabled.");
  } catch (error) {
    console.error(error);
    errorElement.textContent =
      "Login failed. Check your Firebase Authentication credentials.";
    errorElement.classList.remove("hidden");
  }
}

function enableAdminMode() {
  isAdmin = true;
  document.body.classList.add("admin-mode");
  $("adminBar").classList.remove("hidden");
  document.querySelectorAll(".editable").forEach((element) => {
    element.contentEditable = "true";
  });
  setupImageEditors();
  showToast("You are now editing the live website.");
}

function disableAdminMode() {
  isAdmin = false;
  document.body.classList.remove("admin-mode");
  $("adminBar").classList.add("hidden");
  document.querySelectorAll(".editable").forEach((element) => {
    element.contentEditable = "false";
  });
}

async function logoutAdmin() {
  try {
    await auth.signOut();
  } catch (error) {
    console.warn(error);
  }
  disableAdminMode();
  showToast("Admin mode closed.");
}

/* ============================================================
   IMAGE URL EDITING
============================================================ */

function setupImageEditors() {
  document.querySelectorAll("img[data-content-key]").forEach((image) => {
    image.onclick = function () {
      if (!isAdmin) return;
      const currentURL = image.src;
      const newURL = prompt("Enter the new image URL:", currentURL);
      if (!newURL) return;

      image.src = newURL;
      siteContent[image.dataset.contentKey] = newURL;
      showToast("Image changed. Click Save to Firebase.");
    };
  });
}

/* ============================================================
   SAVE CMS
============================================================ */

async function saveCMS() {
  if (!isAdmin || !currentUser) {
    showToast("Admin login required.");
    return;
  }

  document.querySelectorAll("[data-content-key]").forEach((element) => {
    const key = element.dataset.contentKey;
    if (element.tagName === "IMG") {
      siteContent[key] = element.src;
    } else {
      siteContent[key] = element.innerText.trim();
    }
  });

  try {
    await db
      .collection("site_content")
      .doc("homepage")
      .set(
        {
          ...siteContent,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedBy: currentUser.email,
        },
        { merge: true },
      );

    showToast("Homepage saved to Firebase.");
  } catch (error) {
    console.error(error);
    showToast("Save failed. Check Firestore rules.");
  }
}

/* ============================================================
   PRODUCTS
============================================================ */

function renderProducts() {
  const grid = $("productGrid");
  let filtered = products;

  if (currentFilter !== "All") {
    filtered = products.filter((product) => {
      return (
        product.category === currentFilter ||
        product.name.toLowerCase().includes(currentFilter.toLowerCase()) ||
        String(product.description || "")
          .toLowerCase()
          .includes(currentFilter.toLowerCase())
      );
    });
  }

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-16 text-stone-500">
        No products found.
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((product) => productCard(product)).join("");
  refreshIcons();
}

function productCard(product) {
  const isWishlisted = wishlist.includes(product.id);
  const tag = product.tag || (product.stock ? "NEW" : "OUT OF STOCK");

  return `
    <article class="product-card group bg-white rounded-3xl p-3 border border-stone-200/80 shadow-sm flex flex-col justify-between">
      <div class="relative bg-cream rounded-2xl overflow-hidden aspect-[4/5]">
        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          class="product-image w-full h-full object-cover"
          loading="lazy"
        >
        <div class="absolute top-3 left-3">
          <span class="bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase text-charcoal shadow-sm">
            ${escapeHTML(tag)}
          </span>
        </div>
        <button
          onclick="toggleProductWishlist('${escapeHTML(product.id)}')"
          class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:scale-110 transition shadow-sm"
        >
          <i data-lucide="heart" class="w-4 ${isWishlisted ? "fill-terracotta text-terracotta" : "text-stone-600"}"></i>
        </button>
      </div>

      <div class="pt-4 px-1 pb-2 flex-1 flex flex-col justify-between">
        <div>
          <div class="text-[10px] uppercase tracking-widest text-terracotta font-semibold">
            ${escapeHTML(product.category)}
          </div>
          <h3 class="font-medium text-base text-charcoal mt-1 line-clamp-1">
            ${escapeHTML(product.name)}
          </h3>
          <div class="flex items-center gap-1 text-xs text-amber-500 mt-1">
            <span>★★★★★</span>
            <span class="text-stone-400 text-[11px]">(${product.reviews || 50})</span>
          </div>
        </div>

        <div class="flex items-center justify-between mt-4 pt-2">
          <div class="text-base font-bold text-charcoal">
            ${money(product.price)}
          </div>
          <button
            onclick="addToCart('${escapeHTML(product.id)}')"
            class="px-4 py-2 rounded-full bg-charcoal text-white text-xs font-medium hover:bg-terracotta transition shadow-sm"
          >
            Quick Add
          </button>
        </div>
      </div>
    </article>
  `;
}

function filterProducts(filter) {
  currentFilter = filter;
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("bg-charcoal", "text-white");
    btn.classList.add("bg-stone-100", "text-stone-600");
  });

  renderProducts();
  document.getElementById("shop").scrollIntoView({
    behavior: "smooth",
  });
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  if (!product.stock) {
    showToast("This product is currently out of stock.");
    return;
  }

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: productId,
      quantity: 1,
    });
  }

  saveLocalState();
  renderCart();
  updateCartBadge();
  showToast(product.name + " added to your bag.");
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveLocalState();
  renderCart();
  updateCartBadge();
}

function changeQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveLocalState();
  renderCart();
  updateCartBadge();
}

function cartDetails() {
  return cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      return {
        ...product,
        quantity: item.quantity,
      };
    })
    .filter(Boolean);
}

function getCartSubtotal() {
  return cartDetails().reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
}

function getCartDiscount() {
  const subtotal = getCartSubtotal();
  return subtotal > 0 ? subtotal * 0.1 : 0;
}

function getCartTotal() {
  return getCartSubtotal() - getCartDiscount();
}

/* ============================================================
   CART UI
============================================================ */

function renderCart() {
  const items = cartDetails();
  $("cartSubtitle").textContent =
    items.reduce((sum, item) => sum + item.quantity, 0) +
    (items.length === 1 ? " item" : " items");

  if (!items.length) {
    $("cartItems").innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center py-20">
        <div class="w-16 h-16 rounded-full bg-cream flex items-center justify-center">
          <i data-lucide="shopping-bag" class="w-6 text-stone-400"></i>
        </div>
        <h3 class="text-xl mt-5">Your bag is empty.</h3>
        <p class="text-xs text-stone-500 mt-2">
          Discover something beautiful for your routine.
        </p>
        <button
          onclick="closeCart()"
          class="mt-6 px-5 py-2.5 rounded-full bg-charcoal text-white text-xs"
        >
          Continue Shopping
        </button>
      </div>
    `;
  } else {
    $("cartItems").innerHTML = items
      .map(
        (item) => `
      <div class="flex gap-3 py-4 border-b border-stone-100">
        <img
          src="${escapeHTML(item.image)}"
          class="w-20 h-24 object-cover rounded-xl bg-cream"
        >
        <div class="flex-1 min-w-0">
          <div class="flex justify-between gap-2">
            <h4 class="text-sm font-medium">${escapeHTML(item.name)}</h4>
            <button
              onclick="removeFromCart('${escapeHTML(item.id)}')"
              class="text-stone-400 hover:text-red-500"
            >
              <i data-lucide="trash-2" class="w-4"></i>
            </button>
          </div>

          <div class="text-xs text-stone-500 mt-1">
            ${money(item.price)}
          </div>

          <div class="flex items-center justify-between mt-4">
            <div class="flex items-center border border-stone-200 rounded-full">
              <button
                onclick="changeQuantity('${escapeHTML(item.id)}', -1)"
                class="w-8 h-8 flex items-center justify-center"
              >
                −
              </button>
              <span class="text-xs w-6 text-center">
                ${item.quantity}
              </span>
              <button
                onclick="changeQuantity('${escapeHTML(item.id)}', 1)"
                class="w-8 h-8 flex items-center justify-center"
              >
                +
              </button>
            </div>

            <div class="text-sm font-semibold">
              ${money(item.price * item.quantity)}
            </div>
          </div>
        </div>
      </div>
    `,
      )
      .join("");
  }

  $("cartSubtotal").textContent = money(getCartSubtotal());
  $("cartDiscount").textContent = "-" + money(getCartDiscount());
  $("cartTotal").textContent = money(getCartTotal());

  refreshIcons();
}

function updateCartBadge() {
  const quantity = cart.reduce((total, item) => total + item.quantity, 0);
  const badge = $("cartCount");
  badge.textContent = quantity;

  if (quantity > 0) {
    badge.classList.remove("hidden");
    badge.classList.add("flex");
  } else {
    badge.classList.add("hidden");
    badge.classList.remove("flex");
  }
}

function openCart() {
  renderCart();
  $("cartOverlay").classList.remove("hidden");
  $("cartDrawer").classList.remove("closed");
}

function closeCart() {
  $("cartDrawer").classList.add("closed");
  setTimeout(() => {
    $("cartOverlay").classList.add("hidden");
  }, 250);
}

/* ============================================================
   WISHLIST
============================================================ */

function toggleProductWishlist(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter((id) => id !== productId);
    showToast("Removed from wishlist.");
  } else {
    wishlist.push(productId);
    showToast("Added to wishlist.");
  }

  saveLocalState();
  updateWishlistBadge();
  renderProducts();
}

function toggleWishlist() {
  if (!wishlist.length) {
    showToast("Your wishlist is empty.");
    return;
  }

  const wishedProducts = products.filter((product) =>
    wishlist.includes(product.id),
  );

  $("searchResults").innerHTML = `
    <div class="text-xs uppercase tracking-widest text-terracotta mb-4">
      Wishlist
    </div>

    <div class="grid gap-3">
      ${wishedProducts
        .map(
          (product) => `
        <button
          onclick="addToCart('${escapeHTML(product.id)}'); closeSearch()"
          class="flex items-center gap-3 p-3 rounded-2xl bg-cream text-left"
        >
          <img
            src="${escapeHTML(product.image)}"
            class="w-14 h-16 object-cover rounded-xl"
          >
          <div>
            <div class="text-sm font-medium">${escapeHTML(product.name)}</div>
            <div class="text-xs text-stone-500">${money(product.price)}</div>
          </div>
        </button>
      `,
        )
        .join("")}
    </div>
  `;

  openSearch();
}

function updateWishlistBadge() {
  const badge = $("wishlistCount");
  badge.textContent = wishlist.length;

  if (wishlist.length) {
    badge.classList.remove("hidden");
    badge.classList.add("flex");
  } else {
    badge.classList.add("hidden");
    badge.classList.remove("flex");
  }
}

/* ============================================================
   SEARCH
============================================================ */

function openSearch() {
  $("searchModal").classList.remove("hidden");
  setTimeout(() => {
    $("searchInput").focus();
  }, 100);
  searchProducts();
}

function closeSearch() {
  $("searchModal").classList.add("hidden");
}

function searchProducts() {
  const query = $("searchInput").value.trim().toLowerCase();
  const results = query
    ? products.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          String(product.description || "")
            .toLowerCase()
            .includes(query),
      )
    : products.slice(0, 5);

  $("searchResults").innerHTML = `
    <div class="text-xs uppercase tracking-widest text-stone-400 mb-4">
      ${query ? "Search results" : "Popular products"}
    </div>

    <div class="grid gap-3">
      ${
        results.length
          ? results
              .map(
                (product) => `
          <button
            onclick="addToCart('${escapeHTML(product.id)}'); closeSearch()"
            class="flex items-center gap-3 p-3 rounded-2xl hover:bg-cream text-left transition"
          >
            <img
              src="${escapeHTML(product.image)}"
              class="w-14 h-16 object-cover rounded-xl"
            >
            <div class="flex-1">
              <div class="text-sm font-medium">
                ${escapeHTML(product.name)}
              </div>
              <div class="text-xs text-stone-500 mt-1">
                ${escapeHTML(product.category)}
              </div>
            </div>
            <div class="text-sm font-medium">
              ${money(product.price)}
            </div>
          </button>
        `,
              )
              .join("")
          : `
          <div class="py-10 text-center text-sm text-stone-500">
            No products found.
          </div>
        `
      }
    </div>
  `;
}

/* ============================================================
   CHECKOUT
============================================================ */

function openCheckout() {
  if (!cart.length) {
    showToast("Your bag is empty.");
    return;
  }
  $("checkoutTotal").textContent = money(getCartTotal());
  $("checkoutModal").classList.remove("hidden");
}

function closeCheckout() {
  $("checkoutModal").classList.add("hidden");
}

function getCustomerData() {
  return {
    name: $("customerName").value.trim(),
    phone: $("customerPhone").value.trim(),
    address: $("customerAddress").value.trim(),
  };
}

function createOrderText() {
  const customer = getCustomerData();
  const items = cartDetails();

  let text = `✨ NEW Skin1004. ORDER

Customer: ${customer.name}
Phone: ${customer.phone}
Address: ${customer.address}

ITEMS
`;

  items.forEach((item) => {
    text += `\n• ${item.name}
  Qty: ${item.quantity}
  Price: ${money(item.price * item.quantity)}
`;
  });

  text += `
Subtotal: ${money(getCartSubtotal())}
Discount: -${money(getCartDiscount())}
TOTAL: ${money(getCartTotal())}

Thank you for shopping with Glow & Co. ✨`;

  return text;
}

async function orderTelegram() {
  const saved = await saveOrderToFirestore("Telegram");
  if (!saved) return;

  const message = encodeURIComponent(createOrderText());
  const url = `https://t.me/${TELEGRAM_USERNAME}?text=${message}`;
  window.open(url, "_blank");
}

async function payABA() {
  const saved = await saveOrderToFirestore("ABA PayWay");
  if (!saved) return;

  window.open(ABA_PAYMENT_URL, "_blank");
}

async function submitOrder(event) {
  event.preventDefault();
  showToast("Please choose ABA PayWay or Telegram to complete your order.");
}

/* ============================================================
   ROUTINE
============================================================ */

function setRoutine(type) {
  currentRoutine = type;
  const morning = type === "morning";

  $("morningTab").className = morning
    ? "px-5 py-2.5 rounded-full text-xs bg-charcoal text-white"
    : "px-5 py-2.5 rounded-full text-xs text-stone-500";

  $("nightTab").className = !morning
    ? "px-5 py-2.5 rounded-full text-xs bg-charcoal text-white"
    : "px-5 py-2.5 rounded-full text-xs text-stone-500";

  const steps = morning
    ? [
        ["01", "Cleanse", "Start with a gentle cleanser to refresh your skin."],
        [
          "02",
          "Brighten",
          "Apply a few drops of your favorite antioxidant serum.",
        ],
        ["03", "Hydrate", "Seal everything in with a lightweight moisturizer."],
        ["04", "Protect", "Finish with SPF before heading outside."],
      ]
    : [
        ["01", "Cleanse", "Remove makeup, sunscreen and the day's buildup."],
        ["02", "Treat", "Apply your evening serum or targeted treatment."],
        [
          "03",
          "Repair",
          "Use a richer moisturizer to support overnight hydration.",
        ],
        ["04", "Rest", "Let your routine work while you sleep."],
      ];

  $("routineContent").innerHTML = steps
    .map(
      (step) => `
    <div class="flex gap-4 py-5 border-b border-stone-100 last:border-0">
      <div class="text-xs text-terracotta font-medium pt-1">
        ${step[0]}
      </div>
      <div class="flex-1">
        <h3 class="text-xl">${step[1]}</h3>
        <p class="text-sm text-stone-500 leading-6 mt-1">
          ${step[2]}
        </p>
      </div>
      <div class="w-9 h-9 rounded-full bg-cream flex items-center justify-center shrink-0">
        <i data-lucide="${morning ? "sun" : "moon"}" class="w-4 text-terracotta"></i>
      </div>
    </div>
  `,
    )
    .join("");

  refreshIcons();
}

/* ============================================================
   SKIN QUIZ
============================================================ */

function openQuiz() {
  quizQuestion = 0;
  quizAnswer = null;
  $("quizModal").classList.remove("hidden");
  renderQuiz();
}

function closeQuiz() {
  $("quizModal").classList.add("hidden");
}

function renderQuiz() {
  const questions = [
    {
      title: "How does your skin usually feel?",
      options: [
        ["Dry or tight", "Hydration"],
        ["Oily or shiny", "Acne"],
        ["Balanced", "Brightening"],
        ["Sensitive", "Hydration"],
      ],
    },
    {
      title: "What would you most like to improve?",
      options: [
        ["Breakouts", "Acne"],
        ["Dullness", "Brightening"],
        ["Dryness", "Hydration"],
        ["Fine lines", "Anti-Aging"],
      ],
    },
  ];

  if (quizQuestion >= questions.length) {
    const recommended = products
      .filter((p) => p.category === quizAnswer)
      .slice(0, 3);

    $("quizStep").innerHTML = `
      <div class="text-center py-6">
        <div class="w-16 h-16 rounded-full bg-blush mx-auto flex items-center justify-center">
          <i data-lucide="sparkles" class="text-terracotta"></i>
        </div>
        <h3 class="text-2xl mt-5">
          Your skin ritual starts here.
        </h3>
        <p class="text-sm text-stone-500 mt-2">
          We recommend exploring these products.
        </p>
        <div class="grid gap-3 mt-6 text-left">
          ${
            recommended.length
              ? recommended
                  .map(
                    (p) => `
              <button
                onclick="addToCart('${escapeHTML(p.id)}'); closeQuiz()"
                class="flex gap-3 p-3 bg-cream rounded-2xl"
              >
                <img src="${escapeHTML(p.image)}" class="w-14 h-16 object-cover rounded-xl">
                <div>
                  <div class="text-sm font-medium">${escapeHTML(p.name)}</div>
                  <div class="text-xs text-stone-500 mt-1">${money(p.price)}</div>
                </div>
              </button>
            `,
                  )
                  .join("")
              : `
              <div class="text-center text-sm text-stone-500">
                Explore our full collection for your personalized routine.
              </div>
            `
          }
        </div>
      </div>
    `;

    refreshIcons();
    return;
  }

  const question = questions[quizQuestion];

  $("quizStep").innerHTML = `
    <div class="text-xs text-stone-400 mb-3">
      Question ${quizQuestion + 1} of ${questions.length}
    </div>
    <h3 class="text-2xl mb-6">
      ${question.title}
    </h3>
    <div class="grid gap-3">
      ${question.options
        .map(
          (option) => `
        <button
          onclick="answerQuiz('${option[1]}')"
          class="text-left p-4 rounded-2xl border border-stone-200 hover:border-terracotta hover:bg-blush transition"
        >
          <div class="text-sm font-medium">${option[0]}</div>
        </button>
      `,
        )
        .join("")}
    </div>
  `;
}

function answerQuiz(answer) {
  quizAnswer = answer;
  quizQuestion++;
  renderQuiz();
}

/* ============================================================
   ADMIN PRODUCT MANAGER
============================================================ */

function openProductManager() {
  if (!isAdmin) {
    showToast("Admin login required.");
    return;
  }
  renderAdminProducts();
  $("productManagerModal").classList.remove("hidden");
}

function closeProductManager() {
  $("productManagerModal").classList.add("hidden");
}

function renderAdminProducts() {
  $("adminProductList").innerHTML = products
    .map(
      (product) => `
    <div class="border border-stone-200 rounded-2xl p-3 flex items-center gap-3">
      <img
        src="${escapeHTML(product.image)}"
        class="w-16 h-20 object-cover rounded-xl bg-cream"
      >
      <div class="flex-1 min-w-0">
        <div class="font-medium text-sm">
          ${escapeHTML(product.name)}
        </div>
        <div class="text-xs text-stone-500 mt-1">
          ${escapeHTML(product.category)} · ${money(product.price)}
        </div>
        <div class="text-[10px] mt-1 ${product.stock ? "text-green-600" : "text-red-500"}">
          ${product.stock ? "In stock" : "Out of stock"}
        </div>
      </div>
      <div class="flex gap-1">
        <button
          onclick="editProduct('${escapeHTML(product.id)}')"
          class="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center"
        >
          <i data-lucide="pencil" class="w-4"></i>
        </button>
        <button
          onclick="deleteProduct('${escapeHTML(product.id)}')"
          class="w-9 h-9 rounded-full bg-red-50 text-red-500 flex items-center justify-center"
        >
          <i data-lucide="trash-2" class="w-4"></i>
        </button>
      </div>
    </div>
  `,
    )
    .join("");

  refreshIcons();
}

function newProduct() {
  $("productEditorTitle").textContent = "Add Product";
  $("editProductId").value = "";
  $("editName").value = "";
  $("editCategory").value = "Serum";
  $("editPrice").value = "";
  $("editRating").value = "5";
  $("editImage").value = "";
  $("editDescription").value = "";
  $("editStock").checked = true;

  $("productEditorModal").classList.remove("hidden");
}

function editProduct(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  $("productEditorTitle").textContent = "Edit Product";
  $("editProductId").value = product.id;
  $("editName").value = product.name;
  $("editCategory").value = product.category;
  $("editPrice").value = product.price;
  $("editRating").value = product.rating || 5;
  $("editImage").value = product.image;
  $("editDescription").value = product.description || "";
  $("editStock").checked = product.stock !== false;

  $("productEditorModal").classList.remove("hidden");
}

function closeProductEditor() {
  $("productEditorModal").classList.add("hidden");
}

async function saveProduct(event) {
  event.preventDefault();
  if (!isAdmin || !currentUser) {
    showToast("Admin login required.");
    return;
  }

  const id =
    $("editProductId").value.trim() ||
    $("editName")
      .value.toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") +
      "-" +
      Date.now();

  const product = {
    id,
    name: $("editName").value.trim(),
    category: $("editCategory").value,
    price: Number($("editPrice").value),
    rating: Number($("editRating").value || 5),
    image: $("editImage").value.trim(),
    description: $("editDescription").value.trim(),
    stock: $("editStock").checked,
    updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
    updatedBy: currentUser.email,
  };

  try {
    await db
      .collection("cosmetics_products")
      .doc(id)
      .set(product, { merge: true });

    const index = products.findIndex((p) => p.id === id);
    if (index >= 0) {
      products[index] = product;
    } else {
      products.push(product);
    }

    renderProducts();
    renderAdminProducts();
    closeProductEditor();
    showToast("Product saved to Firebase.");
  } catch (error) {
    console.error(error);
    showToast("Could not save product.");
  }
}

async function deleteProduct(productId) {
  if (!isAdmin || !currentUser) return;
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  if (!confirm(`Delete "${product.name}"?`)) return;

  try {
    await db.collection("products").doc(productId).delete();
    products = products.filter((p) => p.id !== productId);
    renderProducts();
    renderAdminProducts();
    showToast("Product deleted.");
  } catch (error) {
    console.error(error);
    showToast("Could not delete product.");
  }
}

/* ============================================================
   MOBILE
============================================================ */

function toggleMobileMenu() {
  $("mobileMenu").classList.toggle("hidden");
}

/* ============================================================
   FIREBASE AUTH STATE
============================================================ */

auth.onAuthStateChanged((user) => {
  currentUser = user;
  if (user && ADMIN_EMAILS.includes(user.email.toLowerCase())) {
    enableAdminMode();
  }
});

/* ============================================================
   FIREBASE OFFLINE SUPPORT
============================================================ */

try {
  db.enablePersistence({
    synchronizeTabs: true,
  }).catch((error) => {
    console.warn("Firestore persistence unavailable:", error);
  });
} catch (error) {
  console.warn(error);
}

/* ============================================================
   AUTHENTICATION & ROLE SYSTEM
============================================================ */

let authMode = "login";

function openAuthModal() {
  if (currentUser) {
    openProfileModal();
  } else {
    $("authModal").classList.remove("hidden");
  }
}

function closeAuthModal() {
  $("authModal").classList.add("hidden");
  $("authError").classList.add("hidden");
}

function switchAuthMode(mode) {
  authMode = mode;
  if (mode === "login") {
    $("authTitle").textContent = "Sign In";
    $("tabLogin").className =
      "flex-1 py-2 rounded-lg bg-white shadow-sm font-semibold";
    $("tabRegister").className = "flex-1 py-2 rounded-lg text-stone-500";
    $("registerNameField").classList.add("hidden");
    $("authSubmitBtn").textContent = "Log In";
  } else {
    $("authTitle").textContent = "Create Account";
    $("tabRegister").className =
      "flex-1 py-2 rounded-lg bg-white shadow-sm font-semibold";
    $("tabLogin").className = "flex-1 py-2 rounded-lg text-stone-500";
    $("registerNameField").classList.remove("hidden");
    $("authSubmitBtn").textContent = "Register";
  }
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  const email = $("authEmail").value.trim().toLowerCase();
  const password = $("authPassword").value;
  const name = $("authName").value.trim();
  const errorEl = $("authError");
  errorEl.classList.add("hidden");

  try {
    if (authMode === "register") {
      const cred = await auth.createUserWithEmailAndPassword(email, password);
      await db
        .collection("users")
        .doc(cred.user.uid)
        .set({
          name: name || "Customer",
          email: email,
          role: ADMIN_EMAILS.includes(email) ? "admin" : "customer",
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        });
      showToast("Account registered successfully!");
    } else {
      await auth.signInWithEmailAndPassword(email, password);
      showToast("Logged in successfully!");
    }
    closeAuthModal();
  } catch (err) {
    errorEl.textContent = err.message;
    errorEl.classList.remove("hidden");
  }
}

async function loginWithGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  try {
    const result = await auth.signInWithPopup(provider);
    const user = result.user;

    await db
      .collection("users")
      .doc(user.uid)
      .set(
        {
          name: user.displayName || "Google User",
          email: user.email.toLowerCase(),
          role: ADMIN_EMAILS.includes(user.email.toLowerCase())
            ? "admin"
            : "customer",
          lastLogin: firebase.firestore.FieldValue.serverTimestamp(),
        },
        { merge: true },
      );

    showToast("Logged in with Google!");
    closeAuthModal();
  } catch (error) {
    console.error("Google Auth Error:", error);
    $("authError").textContent = error.message;
    $("authError").classList.remove("hidden");
  }
}

function openProfileModal() {
  if (!currentUser) return;

  const displayName =
    currentUser.displayName || currentUser.email.split("@")[0];
  $("profileName").textContent = displayName;
  $("profileEmail").textContent = currentUser.email;
  $("profileInitial").textContent = displayName[0].toUpperCase();

  if (isAdmin) {
    $("adminPanelSection").classList.remove("hidden");
  } else {
    $("adminPanelSection").classList.add("hidden");
  }

  loadUserOrders();
  $("userProfileModal").classList.remove("hidden");
}

function closeProfileModal() {
  $("userProfileModal").classList.add("hidden");
}

async function loadUserOrders() {
  const container = $("userOrdersList");
  try {
    const snap = await db
      .collection("cosmetics_orders")
      .where("userEmail", "==", currentUser.email)
      .get();

    if (snap.empty) {
      container.innerHTML =
        '<div class="text-center py-6 text-stone-400">No orders found yet.</div>';
      return;
    }

    container.innerHTML = snap.docs
      .map((d) => {
        const o = d.data();
        return `
        <div class="p-3 bg-cream rounded-xl flex justify-between items-center">
          <div>
            <div class="font-semibold text-stone-800">${money(o.total)} via ${o.paymentMethod || "Telegram"}</div>
            <div class="text-[10px] text-stone-400">${o.items ? o.items.length : 0} items</div>
          </div>
          <span class="px-2 py-0.5 rounded text-[10px] bg-green-100 text-green-700 font-medium">Completed</span>
        </div>
      `;
      })
      .join("");
  } catch (err) {
    container.innerHTML =
      '<div class="text-center py-4 text-stone-400">Failed to load orders.</div>';
  }
}

async function handleLogout() {
  await auth.signOut();
  currentUser = null;
  disableAdminMode();
  closeProfileModal();
  showToast("Logged out successfully.");
}

/* ============================================================
   RECORD ORDERS TO FIRESTORE
============================================================ */

async function saveOrderToFirestore(paymentMethod) {
  const customer = getCustomerData();
  const items = cartDetails();
  if (!customer.name || !customer.phone || !customer.address) {
    showToast("Please fill in your delivery details.");
    return false;
  }

  const orderData = {
    customer,
    items,
    subtotal: getCartSubtotal(),
    discount: getCartDiscount(),
    total: getCartTotal(),
    paymentMethod,
    userId: currentUser ? currentUser.uid : "guest",
    userEmail: currentUser ? currentUser.email : "guest",
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
  };

  try {
    await db.collection("cosmetics_orders").add(orderData);
    return true;
  } catch (err) {
    console.error("Order save error:", err);
    return false;
  }
}

/* ============================================================
   INITIALIZATION
============================================================ */

async function initializeApp() {
  applySiteContent();
  renderProducts();
  renderCart();
  updateCartBadge();
  updateWishlistBadge();
  setRoutine("morning");
  refreshIcons();

  await Promise.all([loadSiteContent(), loadProducts()]);

  refreshIcons();

  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: false,
      offset: 60,
    });
  }
}

initializeApp();

/* ============================================================
   KEYBOARD SHORTCUTS & GLOBAL CLICKS
============================================================ */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSearch();
    closeCheckout();
    closeAdminLogin();
    closeQuiz();
    closeProductManager();
    closeProductEditor();
  }
});

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href='#']");
  if (link) {
    event.preventDefault();
  }
});

// slide show  control

let currentSlideIndex = 0;
const slides = document.querySelectorAll("#heroSlider .slide");
const dots = document.querySelectorAll(".slider-dot");
let slideInterval;

function updateSlider() {
  slides.forEach((slide, index) => {
    if (index === currentSlideIndex) {
      slide.classList.remove("opacity-0", "pointer-events-none");
      slide.classList.add("opacity-100");
    } else {
      slide.classList.remove("opacity-100");
      slide.classList.add("opacity-0", "pointer-events-none");
    }
  });

  dots.forEach((dot, index) => {
    if (index === currentSlideIndex) {
      dot.classList.add("w-8", "bg-white");
      dot.classList.remove("w-2", "bg-white/40");
    } else {
      dot.classList.remove("w-8", "bg-white");
      dot.classList.add("w-2", "bg-white/40");
    }
  });
}

function nextSlide() {
  currentSlideIndex = (currentSlideIndex + 1) % slides.length;
  updateSlider();
  resetTimer();
}

function prevSlide() {
  currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
  updateSlider();
  resetTimer();
}

function goToSlide(index) {
  currentSlideIndex = index;
  updateSlider();
  resetTimer();
}

function resetTimer() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 4500); // changes slide every 4.5 seconds
}

// Start auto-play
slideInterval = setInterval(nextSlide, 4500);

//Banner popup modal

document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("popup-overlay");
  const closeX = document.getElementById("popup-close-x");
  const declineBtn = document.getElementById("popup-decline");
  const form = document.getElementById("popup-form");

  const isModalClosed = localStorage.getItem("hasSeenPromoModal");

  // Trigger popup after a 1.5-second delay if not dismissed prior
  if (!isModalClosed) {
    setTimeout(() => {
      overlay.classList.remove("hidden");
    }, 1500);
  }

  function hideModal() {
    overlay.classList.add("hidden");
    localStorage.setItem("hasSeenPromoModal", "true");
  }

  closeX.addEventListener("click", hideModal);
  declineBtn.addEventListener("click", hideModal);

  // Close when clicking outside the white card
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) hideModal();
  });

  // Handle Form Submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.querySelector(".email-input").value;
    console.log("Submitted email:", email);
    hideModal();
  });
});
