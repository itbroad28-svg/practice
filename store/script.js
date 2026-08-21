const API = "/api";

// ---------- STATE ----------
let allProducts = [];
let cart = loadCart(); // [{ productId, name, price, image, qty, stock }]
let checkoutItems = []; // items currently being confirmed in the modal (cart[] or single buy-now item)
let countdownTimer = null;

// ---------- DOM ----------
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");

const openCartBtn = document.getElementById("openCart");
const closeCartBtn = document.getElementById("closeCart");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const checkoutBtn = document.getElementById("checkoutBtn");

const checkoutModal = document.getElementById("checkoutModal");
const closeCheckoutBtn = document.getElementById("closeCheckout");
const checkoutSummary = document.getElementById("checkoutSummary");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutMsg = document.getElementById("checkoutMsg");

const toast = document.getElementById("toast");

document.getElementById("year").textContent = new Date().getFullYear();

// ---------- HELPERS ----------
function money(n) {
  return "Rs. " + Math.round(n).toLocaleString("en-PK");
}

function isDiscountActive(p) {
  if (!p.discountPercent || p.discountPercent <= 0) return false;
  if (p.discountEndsAt && new Date(p.discountEndsAt).getTime() < Date.now()) return false;
  return true;
}

function finalPrice(p) {
  if (isDiscountActive(p)) return Math.round(p.price - (p.price * p.discountPercent) / 100);
  return p.price;
}

function timeLeftText(endDate) {
  const diff = new Date(endDate).getTime() - Date.now();
  if (diff <= 0) return null;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  if (days > 0) return `${days}d ${hours}h left`;
  if (hours > 0) return `${hours}h ${mins}m left`;
  return `${mins}m ${secs}s left`;
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.add("hidden"), 2200);
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("bazaar_cart") || "[]");
  } catch {
    return [];
  }
}
function saveCart() {
  localStorage.setItem("bazaar_cart", JSON.stringify(cart));
}

// ---------- LOAD + RENDER PRODUCTS ----------
async function loadProducts() {
  productGrid.innerHTML = Array.from({ length: 8 }).map(() => `<div class="skeleton-card"><div class="skeleton-shine"></div></div>`).join("");
  try {
    const res = await fetch(`${API}/products`);
    allProducts = await res.json();
    renderHero();
    renderGrid();
  } catch (err) {
    productGrid.innerHTML = `<p class="empty-text">Products load nahi ho sake: ${err.message}</p>`;
  }
}

// ---------- HERO / SPLASH (top 6 admin-featured products) ----------
function renderHero() {
  const heroSection = document.getElementById("heroSection");
  const heroGrid = document.getElementById("heroGrid");
  const featured = allProducts.filter((p) => p.isFeatured).slice(0, 6);

  if (featured.length === 0) {
    heroSection.classList.add("hidden");
    heroGrid.innerHTML = "";
    return;
  }

  heroSection.classList.remove("hidden");
  heroGrid.innerHTML = featured.map((p) => productCardHTML(p, true)).join("");
}

// ---------- STAR RATING ----------
function starsHTML(p) {
  const rating = typeof p.rating === "number" ? p.rating : 5;
  const numReviews = p.numReviews ?? 0;
  const full = Math.round(rating);
  const stars = "★".repeat(Math.min(full, 5)) + "☆".repeat(Math.max(5 - full, 0));
  return `<div class="rating-row"><span class="stars">${stars}</span><span class="rating-num">${rating.toFixed(1)}</span><span class="review-count">(${numReviews} reviews)</span></div>`;
}

function getFilteredSorted() {
  const q = searchInput.value.trim().toLowerCase();
  let list = allProducts.filter((p) => p.name.toLowerCase().includes(q));

  switch (sortSelect.value) {
    case "low":
      list = list.slice().sort((a, b) => finalPrice(a) - finalPrice(b));
      break;
    case "high":
      list = list.slice().sort((a, b) => finalPrice(b) - finalPrice(a));
      break;
    case "discount":
      list = list.slice().sort((a, b) => (isDiscountActive(b) ? b.discountPercent : 0) - (isDiscountActive(a) ? a.discountPercent : 0));
      break;
    default:
      list = list.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  return list;
}

function renderGrid() {
  const list = getFilteredSorted();
  resultCount.textContent = `${list.length} product${list.length === 1 ? "" : "s"} mile`;

  if (list.length === 0) {
    productGrid.innerHTML = `<p class="empty-text">Koi product nahi mila. Kuch aur try karein.</p>`;
    return;
  }

  productGrid.innerHTML = list.map((p) => productCardHTML(p)).join("");
  tickCountdowns();
}

function productCardHTML(p, isHero) {
  const active = isDiscountActive(p);
  const price = finalPrice(p);
  const imgSrc = p.image || "";
  const lowStock = p.stock !== undefined && p.stock > 0 && p.stock <= 5;

  return `
    <div class="product-card${isHero ? " hero-card" : ""}" data-id="${p._id}">
      <div class="product-media">
        <img src="${imgSrc}" alt="${escapeHtml(p.name)}" onerror="this.src='https://placehold.co/400x300?text=No+Image'" />
        ${active ? `<span class="discount-badge">-${p.discountPercent}%</span>` : ""}
        ${lowStock ? `<span class="stock-badge">Sirf ${p.stock} bache hain</span>` : ""}
      </div>
      <div class="info">
        <h3>${escapeHtml(p.name)}</h3>
        ${starsHTML(p)}
        <div class="price-row">
          <span class="price-now">${money(price)}</span>
          ${active ? `<span class="price-old">${money(p.price)}</span><span class="price-off">${p.discountPercent}% off</span>` : ""}
        </div>
        ${active && p.discountEndsAt ? `<span class="countdown-chip" data-ends="${p.discountEndsAt}">⏰ <span class="cd-text">${timeLeftText(p.discountEndsAt) || ""}</span></span>` : ""}
        <p class="desc">${escapeHtml(p.description || "")}</p>
        <div class="card-actions">
          <button class="btn-outline" onclick='addToCart("${p._id}")'>Add to Cart</button>
          <button class="btn-accent" onclick='buyNow("${p._id}")'>Buy Now</button>
        </div>
      </div>
    </div>`;
}

function escapeHtml(str) {
  const d = document.createElement("div");
  d.textContent = str || "";
  return d.innerHTML;
}

// ---------- LIVE COUNTDOWNS ----------
function tickCountdowns() {
  clearInterval(countdownTimer);
  countdownTimer = setInterval(() => {
    document.querySelectorAll(".countdown-chip").forEach((chip) => {
      const ends = chip.dataset.ends;
      const text = timeLeftText(ends);
      if (!text) {
        renderGrid(); // sale expired, refresh view
        return;
      }
      chip.querySelector(".cd-text").textContent = text;
    });
  }, 1000);
}

// ---------- SEARCH / SORT ----------
searchInput.addEventListener("input", renderGrid);
sortSelect.addEventListener("change", renderGrid);

// ---------- CART ----------
function addToCart(id, silent) {
  const p = allProducts.find((x) => x._id === id);
  if (!p) return;
  const existing = cart.find((c) => c.productId === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ productId: id, name: p.name, price: finalPrice(p), image: p.image, qty: 1, stock: p.stock });
  }
  saveCart();
  renderCart();
  if (!silent) showToast("✅ Cart mein add ho gaya");
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.productId === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((c) => c.productId !== id);
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.productId !== id);
  saveCart();
  renderCart();
}

function cartTotal() {
  return cart.reduce((sum, c) => sum + c.price * c.qty, 0);
}

function renderCart() {
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  cartCountEl.textContent = count;
  checkoutBtn.disabled = cart.length === 0;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<div class="empty-cart"><div class="ec-icon">🛒</div><p>Cart abhi khaali hai</p></div>`;
  } else {
    cartItemsEl.innerHTML = cart
      .map(
        (c) => `
      <div class="cart-item">
        <img src="${c.image || ""}" onerror="this.src='https://placehold.co/100x100?text=No+Image'" />
        <div class="ci-info">
          <div class="ci-name">${escapeHtml(c.name)}</div>
          <div class="ci-price">${money(c.price)}</div>
          <div class="qty-stepper">
            <button onclick="changeQty('${c.productId}', -1)">−</button>
            <span>${c.qty}</span>
            <button onclick="changeQty('${c.productId}', 1)">+</button>
          </div>
        </div>
        <button class="ci-remove" onclick="removeFromCart('${c.productId}')">&times;</button>
      </div>`
      )
      .join("");
  }
  cartSubtotalEl.textContent = money(cartTotal());
}

openCartBtn.addEventListener("click", () => {
  cartDrawer.classList.remove("hidden");
  cartOverlay.classList.remove("hidden");
});
function closeCartDrawer() {
  cartDrawer.classList.add("hidden");
  cartOverlay.classList.add("hidden");
}
closeCartBtn.addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);

// ---------- BUY NOW (single item, skips cart) ----------
function buyNow(id) {
  const p = allProducts.find((x) => x._id === id);
  if (!p) return;
  checkoutItems = [{ productId: id, name: p.name, price: finalPrice(p), qty: 1 }];
  openCheckout();
}

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  checkoutItems = cart.map((c) => ({ productId: c.productId, name: c.name, price: c.price, qty: c.qty }));
  closeCartDrawer();
  openCheckout();
});

// ---------- CHECKOUT MODAL ----------
function openCheckout() {
  checkoutMsg.textContent = "";
  checkoutMsg.className = "msg";
  checkoutForm.reset();

  const total = checkoutItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  checkoutSummary.innerHTML =
    checkoutItems
      .map((i) => `<div class="cs-row"><span>${escapeHtml(i.name)} &times; ${i.qty}</span><span>${money(i.price * i.qty)}</span></div>`)
      .join("") + `<div class="cs-row cs-total"><span>Total</span><span>${money(total)}</span></div>`;

  checkoutModal.classList.remove("hidden");
}
closeCheckoutBtn.addEventListener("click", () => checkoutModal.classList.add("hidden"));
checkoutModal.addEventListener("click", (e) => {
  if (e.target === checkoutModal) checkoutModal.classList.add("hidden");
});

checkoutForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  checkoutMsg.textContent = "";
  checkoutMsg.className = "msg";

  const formData = new FormData(checkoutForm);
  const buyerInfo = Object.fromEntries(formData.entries());
  const submitBtn = checkoutForm.querySelector("button[type=submit]");
  submitBtn.disabled = true;
  submitBtn.textContent = "Order ja raha hai...";

  try {
    for (const item of checkoutItems) {
      const res = await fetch(`${API}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: item.productId,
          quantity: item.qty,
          buyerName: buyerInfo.buyerName,
          phone: buyerInfo.phone,
          address: buyerInfo.address,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Order fail ho gaya");
    }

    checkoutMsg.textContent = "✅ Order successfully place ho gaya! Hum jald contact karenge.";
    checkoutMsg.classList.add("success");

    // clear whatever was just ordered from the cart (buy-now items aren't in cart anyway)
    const orderedIds = new Set(checkoutItems.map((i) => i.productId));
    cart = cart.filter((c) => !orderedIds.has(c.productId));
    saveCart();
    renderCart();

    setTimeout(() => {
      checkoutModal.classList.add("hidden");
    }, 1800);
  } catch (err) {
    checkoutMsg.textContent = "❌ " + err.message;
    checkoutMsg.classList.add("error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Order Confirm Karein";
  }
});

// ---------- INIT ----------
renderCart();
loadProducts();
