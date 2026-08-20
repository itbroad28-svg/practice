const API = "/api";

// ---------- STATE ----------
let allProducts = [];
let allCategories = [];
let siteConfig = null;
let activeCategory = "";
let cart = loadCart(); // [{ productId, name, price, image, qty, stock }]
let checkoutItems = []; // items currently being confirmed in the modal (cart[] or single buy-now item)
let countdownTimer = null;

// ---------- DOM ----------
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");
const sectionTitle = document.getElementById("sectionTitle");
const categoryStrip = document.getElementById("categoryStrip");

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

const detailModal = document.getElementById("detailModal");
const closeDetailBtn = document.getElementById("closeDetail");
const detailContent = document.getElementById("detailContent");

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

function escapeHtml(str) {
  const d = document.createElement("div");
  d.textContent = str || "";
  return d.innerHTML;
}

function starHTML(rating) {
  const full = Math.round(rating || 0);
  return "★★★★★☆☆☆☆☆".slice(5 - full, 10 - full);
}

// ---------- SITE CONFIG (header / footer / splash) ----------
async function loadSiteConfig() {
  try {
    const res = await fetch(`${API}/config`);
    siteConfig = await res.json();
    applySiteConfig();
    runSplash();
  } catch (err) {
    document.getElementById("splashScreen").classList.add("hidden");
  }
}

function applySiteConfig() {
  const c = siteConfig;
  document.title = `${c.siteName} — Online Shopping`;

  document.getElementById("promoStrip").textContent = c.topBarText;
  document.getElementById("logoText").innerHTML = c.siteName.replace(/\s+(\S+)$/, " <b>$1</b>");
  if (c.logoImage) {
    document.getElementById("logoMark").innerHTML = `<img src="${c.logoImage}" class="logo-img" alt="logo"/>`;
  } else {
    document.getElementById("logoMark").textContent = c.logoEmoji || "🛍️";
  }

  document.getElementById("footerSiteName").textContent = c.siteName;
  document.getElementById("footerAbout").textContent = c.footerAbout;
  document.getElementById("footerPhone").textContent = c.footerPhone ? `📞 ${c.footerPhone}` : "";
  document.getElementById("footerEmail").textContent = c.footerEmail ? `✉️ ${c.footerEmail}` : "";
  document.getElementById("footerAddress").textContent = c.footerAddress ? `📍 ${c.footerAddress}` : "";
  document.getElementById("copyrightText").textContent = c.copyrightText;

  const socialWrap = document.getElementById("footerSocial");
  const socials = [];
  if (c.footerFacebook) socials.push(`<a href="${c.footerFacebook}" target="_blank" rel="noopener">Facebook</a>`);
  if (c.footerInstagram) socials.push(`<a href="${c.footerInstagram}" target="_blank" rel="noopener">Instagram</a>`);
  if (c.footerWhatsapp) socials.push(`<a href="https://wa.me/${c.footerWhatsapp}" target="_blank" rel="noopener">WhatsApp</a>`);
  socialWrap.innerHTML = socials.join("");
}

function runSplash() {
  const splash = document.getElementById("splashScreen");
  const c = siteConfig;

  if (!c.splashEnabled || sessionStorage.getItem("bazaar_splash_shown")) {
    splash.classList.add("hidden");
    return;
  }

  document.getElementById("splashTitle").textContent = c.siteName;
  document.getElementById("splashTagline").textContent = c.splashTagline;

  const box = document.getElementById("splashProductBox");
  if (c.splashProduct && c.splashProduct.name) {
    const p = c.splashProduct;
    const active = isDiscountActive(p);
    const price = finalPrice(p);
    box.innerHTML = `
      <div class="splash-product-card">
        <img src="${p.image || (p.images && p.images[0]) || ""}" onerror="this.src='https://placehold.co/240x180?text=Apna+Bazaar'" />
        <div class="splash-product-name">${escapeHtml(p.name)}</div>
        <div class="splash-product-price">
          <span>${money(price)}</span>
          ${active ? `<s>${money(p.price)}</s><b>${p.discountPercent}% OFF</b>` : ""}
        </div>
      </div>`;
  } else {
    box.innerHTML = "";
  }

  splash.classList.remove("hidden");
  sessionStorage.setItem("bazaar_splash_shown", "1");
  setTimeout(() => {
    splash.classList.add("splash-fade");
    setTimeout(() => splash.classList.add("hidden"), 500);
  }, c.splashDurationMs || 2600);

  splash.addEventListener("click", () => {
    splash.classList.add("splash-fade");
    setTimeout(() => splash.classList.add("hidden"), 300);
  });
}

// ---------- CATEGORIES ----------
async function loadCategories() {
  try {
    const res = await fetch(`${API}/categories`);
    allCategories = await res.json();
    renderCategoryStrip();
  } catch (err) {
    categoryStrip.innerHTML = "";
  }
}

function renderCategoryStrip() {
  const chips = [`<button class="cat-chip ${activeCategory === "" ? "active" : ""}" data-cat="">
      <span class="cat-chip-icon">🏬</span><span>Sab</span>
    </button>`]
    .concat(
      allCategories.map(
        (c) => `
      <button class="cat-chip ${activeCategory === c._id ? "active" : ""}" data-cat="${c._id}">
        <span class="cat-chip-icon"><img src="${c.image}" onerror="this.src='https://placehold.co/40x40?text=%20'" /></span>
        <span>${escapeHtml(c.name)}</span>
      </button>`
      )
    );
  categoryStrip.innerHTML = chips.join("");

  categoryStrip.querySelectorAll(".cat-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderCategoryStrip();
      const catObj = allCategories.find((c) => c._id === activeCategory);
      sectionTitle.textContent = catObj ? catObj.name : "Aaj ki Deals";
      renderGrid();
    });
  });
}

// ---------- LOAD + RENDER PRODUCTS ----------
async function loadProducts() {
  productGrid.innerHTML = Array.from({ length: 8 }).map(() => `<div class="skeleton-card"><div class="skeleton-shine"></div></div>`).join("");
  try {
    const res = await fetch(`${API}/products`);
    allProducts = await res.json();
    renderGrid();
  } catch (err) {
    productGrid.innerHTML = `<p class="empty-text">Products load nahi ho sake: ${err.message}</p>`;
  }
}

function getFilteredSorted() {
  const q = searchInput.value.trim().toLowerCase();
  let list = allProducts.filter((p) => p.name.toLowerCase().includes(q));

  if (activeCategory) {
    list = list.filter((p) => {
      const catId = p.category && p.category._id ? p.category._id : p.category;
      return catId === activeCategory;
    });
  }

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

function productCardHTML(p) {
  const active = isDiscountActive(p);
  const price = finalPrice(p);
  const imgSrc = p.image || (p.images && p.images[0]) || "";
  const lowStock = p.stock !== undefined && p.stock > 0 && p.stock <= 5;

  return `
    <div class="product-card" data-id="${p._id}">
      <div class="product-media" onclick="openDetail('${p._id}')">
        <img src="${imgSrc}" alt="${escapeHtml(p.name)}" onerror="this.src='https://placehold.co/400x300?text=No+Image'" />
        ${active ? `<span class="discount-badge">-${p.discountPercent}%</span>` : ""}
        ${lowStock ? `<span class="stock-badge">Sirf ${p.stock} bache hain</span>` : ""}
      </div>
      <div class="info">
        <h3 onclick="openDetail('${p._id}')">${escapeHtml(p.name)}</h3>
        ${p.ratingCount ? `<div class="rating-row"><span class="stars">${starHTML(p.ratingAvg)}</span><span class="rating-count">(${p.ratingCount})</span></div>` : ""}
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

// ---------- PRODUCT DETAIL (image gallery + reviews) ----------
async function openDetail(id) {
  const p = allProducts.find((x) => x._id === id);
  if (!p) return;

  const images = p.images && p.images.length ? p.images : [p.image].filter(Boolean);
  const active = isDiscountActive(p);
  const price = finalPrice(p);

  detailContent.innerHTML = `
    <div class="detail-grid">
      <div class="detail-gallery">
        <div class="detail-main-img">
          <img id="detailMainImg" src="${images[0] || ""}" onerror="this.src='https://placehold.co/500x400?text=No+Image'" />
          ${active ? `<span class="discount-badge">-${p.discountPercent}%</span>` : ""}
        </div>
        ${images.length > 1 ? `<div class="detail-thumbs">${images.map((img, i) => `<img src="${img}" class="${i === 0 ? "active" : ""}" onclick="switchDetailImg(this, '${img}')" onerror="this.src='https://placehold.co/100x100?text=No+Image'" />`).join("")}</div>` : ""}
      </div>
      <div class="detail-info">
        <h2>${escapeHtml(p.name)}</h2>
        ${p.ratingCount ? `<div class="rating-row"><span class="stars">${starHTML(p.ratingAvg)}</span><span class="rating-count">${p.ratingAvg} · ${p.ratingCount} reviews</span></div>` : `<div class="rating-row rating-empty">Abhi tak koi review nahi</div>`}
        <div class="price-row price-row-lg">
          <span class="price-now">${money(price)}</span>
          ${active ? `<span class="price-old">${money(p.price)}</span><span class="price-off">${p.discountPercent}% off</span>` : ""}
        </div>
        ${active && p.discountEndsAt ? `<span class="countdown-chip" data-ends="${p.discountEndsAt}">⏰ <span class="cd-text">${timeLeftText(p.discountEndsAt) || ""}</span></span>` : ""}
        <p class="detail-desc">${escapeHtml(p.description || "")}</p>
        <p class="detail-stock">${p.stock > 0 ? `✅ Stock mein hai (${p.stock} available)` : "❌ Stock khatam"}</p>
        <div class="card-actions">
          <button class="btn-outline" onclick='addToCart("${p._id}")'>Add to Cart</button>
          <button class="btn-accent" onclick='buyNow("${p._id}")'>Buy Now</button>
        </div>
      </div>
    </div>

    <div class="detail-reviews">
      <h3>Reviews</h3>
      <div id="reviewsList" class="reviews-list-store"><p class="empty-text">Loading...</p></div>

      <form id="reviewForm" class="review-form">
        <p class="review-form-title">Apna review dein</p>
        <input type="hidden" name="productId" value="${p._id}" />
        <label>Aapka Naam
          <input type="text" name="name" required placeholder="Naam likhein" />
        </label>
        <label>Rating
          <select name="rating" required>
            <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
            <option value="4">⭐⭐⭐⭐ Good</option>
            <option value="3">⭐⭐⭐ Average</option>
            <option value="2">⭐⭐ Poor</option>
            <option value="1">⭐ Bad</option>
          </select>
        </label>
        <label>Comment
          <textarea name="comment" rows="2" placeholder="Apna tajurba likhein"></textarea>
        </label>
        <button type="submit" class="btn-primary">Review Submit Karein</button>
        <p id="reviewMsg" class="msg"></p>
      </form>
    </div>
  `;

  detailModal.classList.remove("hidden");
  tickCountdowns();
  loadReviewsForProduct(p._id);

  document.getElementById("reviewForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("reviewMsg");
    msg.textContent = "";
    msg.className = "msg";
    const formData = new FormData(e.target);
    const body = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(`${API}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Review submit nahi hua");

      msg.textContent = "✅ Review submit ho gaya, shukriya!";
      msg.classList.add("success");
      e.target.reset();
      loadReviewsForProduct(p._id);
      loadProducts(); // refresh rating on cards
    } catch (err) {
      msg.textContent = "❌ " + err.message;
      msg.classList.add("error");
    }
  });
}

function switchDetailImg(el, src) {
  document.getElementById("detailMainImg").src = src;
  document.querySelectorAll(".detail-thumbs img").forEach((t) => t.classList.remove("active"));
  el.classList.add("active");
}

async function loadReviewsForProduct(productId) {
  const list = document.getElementById("reviewsList");
  try {
    const res = await fetch(`${API}/reviews/product/${productId}`);
    const reviews = await res.json();

    if (reviews.length === 0) {
      list.innerHTML = `<p class="empty-text">Sab se pehla review aap likhein!</p>`;
      return;
    }

    list.innerHTML = reviews
      .map(
        (r) => `
      <div class="review-item">
        <div class="review-item-head">
          <b>${escapeHtml(r.name)}</b>
          <span class="stars">${starHTML(r.rating)}</span>
        </div>
        <p>${escapeHtml(r.comment || "")}</p>
        <span class="review-date">${new Date(r.createdAt).toLocaleDateString("en-PK")}</span>
      </div>`
      )
      .join("");
  } catch (err) {
    list.innerHTML = `<p class="empty-text">Reviews load nahi ho sake.</p>`;
  }
}

closeDetailBtn.addEventListener("click", () => detailModal.classList.add("hidden"));
detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) detailModal.classList.add("hidden");
});

// ---------- CART ----------
function addToCart(id, silent) {
  const p = allProducts.find((x) => x._id === id);
  if (!p) return;
  const existing = cart.find((c) => c.productId === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const img = p.image || (p.images && p.images[0]) || "";
    cart.push({ productId: id, name: p.name, price: finalPrice(p), image: img, qty: 1, stock: p.stock });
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
  detailModal.classList.add("hidden");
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
loadSiteConfig();
loadCategories();
loadProducts();
