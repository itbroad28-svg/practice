const API = "/api";

// ---------- SIDEBAR / TAB SWITCHING ----------
const tabBtns = document.querySelectorAll(".tab-btn");
const tabSections = document.querySelectorAll(".tab-section");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    tabSections.forEach((s) => s.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
    closeSidebar();

    if (btn.dataset.tab === "dashboard") loadDashboard();
    if (btn.dataset.tab === "products") loadProducts();
    if (btn.dataset.tab === "categories") loadCategories();
    if (btn.dataset.tab === "orders") loadOrders();
    if (btn.dataset.tab === "reviews") loadReviews();
    if (btn.dataset.tab === "settings") loadSettings();
  });
});

document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("open");
});
function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("open");
}
sidebarOverlay.addEventListener("click", closeSidebar);

function money(n) {
  return "Rs. " + Math.round(n).toLocaleString("en-PK");
}

function isDiscountActive(p) {
  if (!p.discountPercent || p.discountPercent <= 0) return false;
  if (p.discountEndsAt && new Date(p.discountEndsAt).getTime() < Date.now()) return false;
  return true;
}

function escapeHtml(str) {
  const d = document.createElement("div");
  d.textContent = str || "";
  return d.innerHTML;
}

// ---------- CATEGORIES: shared state ----------
let allCategories = [];

async function fetchCategories() {
  const res = await fetch(`${API}/categories`);
  allCategories = await res.json();
  return allCategories;
}

function fillCategoryOptions(selectEl, selectedId) {
  const options = ['<option value="">-- Category chunein --</option>']
    .concat(allCategories.map((c) => `<option value="${c._id}" ${c._id === selectedId ? "selected" : ""}>${escapeHtml(c.name)}</option>`));
  selectEl.innerHTML = options.join("");
}

// ---------- DASHBOARD ----------
async function loadDashboard() {
  const statGrid = document.getElementById("statGrid");
  const dashOrders = document.getElementById("dashOrders");
  statGrid.innerHTML = "Loading...";
  dashOrders.innerHTML = "";

  try {
    const [products, orders, categories] = await Promise.all([
      fetch(`${API}/products`).then((r) => r.json()),
      fetch(`${API}/orders`).then((r) => r.json()),
      fetch(`${API}/categories`).then((r) => r.json()),
    ]);

    const pending = orders.filter((o) => o.status === "Pending").length;
    const revenue = orders.reduce((sum, o) => sum + o.price * o.quantity, 0);
    const lowStock = products.filter((p) => p.stock !== undefined && p.stock <= 5).length;

    statGrid.innerHTML = `
      <div class="stat-card"><div class="stat-num">${products.length}</div><div class="stat-label">📦 Total Products</div></div>
      <div class="stat-card"><div class="stat-num">${categories.length}</div><div class="stat-label">🗂️ Categories</div></div>
      <div class="stat-card"><div class="stat-num">${orders.length}</div><div class="stat-label">🧾 Total Orders</div></div>
      <div class="stat-card"><div class="stat-num">${pending}</div><div class="stat-label">⏳ Pending Orders</div></div>
      <div class="stat-card"><div class="stat-num">${money(revenue)}</div><div class="stat-label">💰 Total Sales</div></div>
      <div class="stat-card ${lowStock > 0 ? "stat-warn" : ""}"><div class="stat-num">${lowStock}</div><div class="stat-label">⚠️ Low Stock Items</div></div>
    `;

    dashOrders.innerHTML = orders.slice(0, 5).map(orderCardHTML).join("") || `<p class="empty-text">Abhi tak koi order nahi aaya.</p>`;
  } catch (err) {
    statGrid.innerHTML = `<p class="empty-text">Error: ${err.message}</p>`;
  }
}

// ---------- ADD PRODUCT (form submit) ----------
const productForm = document.getElementById("productForm");
const formMsg = document.getElementById("formMsg");

productForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  formMsg.textContent = "";
  formMsg.className = "msg";

  const formData = new FormData(productForm);
  const submitBtn = productForm.querySelector("button[type=submit]");
  submitBtn.disabled = true;

  try {
    const res = await fetch(`${API}/products`, {
      method: "POST",
      body: formData, // multipart/form-data auto set by browser
    });
    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "Kuch ghalat ho gaya");

    formMsg.textContent = "✅ Product successfully upload ho gaya!";
    formMsg.classList.add("success");
    productForm.reset();
  } catch (err) {
    formMsg.textContent = "❌ " + err.message;
    formMsg.classList.add("error");
  } finally {
    submitBtn.disabled = false;
  }
});

// populate category dropdown on the Add Product tab
(async () => {
  await fetchCategories();
  fillCategoryOptions(document.getElementById("categorySelect"));
})();

// ---------- LOAD ALL PRODUCTS ----------
async function loadProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "Loading...";

  try {
    await fetchCategories();
    const res = await fetch(`${API}/products`);
    const products = await res.json();

    if (products.length === 0) {
      grid.innerHTML = `<p class="empty-text">Abhi tak koi product upload nahi hua.</p>`;
      return;
    }

    grid.innerHTML = products.map(productCardHTML).join("");
  } catch (err) {
    grid.innerHTML = `<p class="empty-text">Error: ${err.message}</p>`;
  }
}

function productCardHTML(p) {
  const active = isDiscountActive(p);
  const cover = p.image || (p.images && p.images[0]) || "";
  const catName = p.category && p.category.name ? p.category.name : "Uncategorized";
  return `
    <div class="product-card">
      <div class="product-media">
        <img src="${cover}" alt="${escapeHtml(p.name)}" onerror="this.src='https://placehold.co/220x160?text=No+Image'" />
        ${active ? `<span class="discount-badge">-${p.discountPercent}%</span>` : ""}
      </div>
      <div class="info">
        <span class="cat-tag">${escapeHtml(catName)}</span>
        <h3>${escapeHtml(p.name)}</h3>
        <div class="price-row">
          <span class="price">${money(p.finalPrice)}</span>
          ${active ? `<span class="price-old">${money(p.price)}</span>` : ""}
        </div>
        ${active && p.discountEndsAt ? `<p class="offer-until">Offer khatam: ${new Date(p.discountEndsAt).toLocaleString("en-PK")}</p>` : ""}
        ${p.ratingCount ? `<p class="rating-line">⭐ ${p.ratingAvg} (${p.ratingCount} reviews)</p>` : ""}
        <p class="desc">${escapeHtml(p.description || "")}</p>
        <p class="stock-line">Stock: ${p.stock ?? "-"}</p>
        <div class="card-actions">
          <button class="btn-outline" onclick='openEditModal(${JSON.stringify(p).replace(/'/g, "&apos;")})'>Edit</button>
          <button class="del-btn" onclick="deleteProduct('${p._id}')">Delete</button>
        </div>
      </div>
    </div>`;
}

async function deleteProduct(id) {
  if (!confirm("Kya aap is product ko delete karna chahte hain?")) return;
  try {
    await fetch(`${API}/products/${id}`, { method: "DELETE" });
    loadProducts();
  } catch (err) {
    alert("Delete nahi ho saka: " + err.message);
  }
}

// ---------- EDIT PRODUCT MODAL ----------
const editModal = document.getElementById("editModal");
const editForm = document.getElementById("editForm");
const editMsg = document.getElementById("editMsg");

function openEditModal(p) {
  editMsg.textContent = "";
  editMsg.className = "msg";
  document.getElementById("editProductId").value = p._id;
  fillCategoryOptions(document.getElementById("editCategory"), p.category ? p.category._id || p.category : "");
  document.getElementById("editDiscountPercent").value = p.discountPercent || "";
  document.getElementById("editDiscountEndsAt").value = p.discountEndsAt
    ? new Date(p.discountEndsAt).toISOString().slice(0, 16)
    : "";
  document.getElementById("editStock").value = p.stock ?? "";
  editModal.classList.remove("hidden");
}
document.getElementById("closeEditModal").addEventListener("click", () => editModal.classList.add("hidden"));
editModal.addEventListener("click", (e) => {
  if (e.target === editModal) editModal.classList.add("hidden");
});

editForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("editProductId").value;
  const category = document.getElementById("editCategory").value;
  const discountPercent = document.getElementById("editDiscountPercent").value;
  const discountEndsAt = document.getElementById("editDiscountEndsAt").value;
  const stock = document.getElementById("editStock").value;

  try {
    const res = await fetch(`${API}/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category, discountPercent, discountEndsAt, stock }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Update fail ho gaya");

    editMsg.textContent = "✅ Update ho gaya!";
    editMsg.classList.add("success");
    setTimeout(() => {
      editModal.classList.add("hidden");
      loadProducts();
    }, 900);
  } catch (err) {
    editMsg.textContent = "❌ " + err.message;
    editMsg.classList.add("error");
  }
});

document.getElementById("removeDiscountBtn").addEventListener("click", async () => {
  const id = document.getElementById("editProductId").value;
  try {
    const res = await fetch(`${API}/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ removeDiscount: "true" }),
    });
    if (!res.ok) throw new Error("Discount hataane mein masla hua");
    editModal.classList.add("hidden");
    loadProducts();
  } catch (err) {
    editMsg.textContent = "❌ " + err.message;
    editMsg.classList.add("error");
  }
});

// ---------- CATEGORIES ----------
const categoryForm = document.getElementById("categoryForm");
const categoryMsg = document.getElementById("categoryMsg");

categoryForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  categoryMsg.textContent = "";
  categoryMsg.className = "msg";
  const formData = new FormData(categoryForm);

  try {
    const res = await fetch(`${API}/categories`, { method: "POST", body: formData });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Kuch ghalat ho gaya");

    categoryMsg.textContent = "✅ Category add ho gayi!";
    categoryMsg.classList.add("success");
    categoryForm.reset();
    loadCategories();
  } catch (err) {
    categoryMsg.textContent = "❌ " + err.message;
    categoryMsg.classList.add("error");
  }
});

async function loadCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = "Loading...";
  try {
    await fetchCategories();
    if (allCategories.length === 0) {
      grid.innerHTML = `<p class="empty-text">Abhi tak koi category nahi bani.</p>`;
      return;
    }
    grid.innerHTML = allCategories
      .map(
        (c) => `
      <div class="category-card">
        <img src="${c.image}" onerror="this.src='https://placehold.co/160x160?text=No+Image'" />
        <div class="cc-name">${escapeHtml(c.name)}</div>
        <button class="del-btn" onclick="deleteCategory('${c._id}')">Delete</button>
      </div>`
      )
      .join("");
  } catch (err) {
    grid.innerHTML = `<p class="empty-text">Error: ${err.message}</p>`;
  }
}

async function deleteCategory(id) {
  if (!confirm("Category delete karne se us category ke products 'Uncategorized' ho jayenge. Confirm karein?")) return;
  try {
    await fetch(`${API}/categories/${id}`, { method: "DELETE" });
    loadCategories();
  } catch (err) {
    alert("Delete nahi ho saka: " + err.message);
  }
}

// ---------- ORDERS ----------
function orderCardHTML(o) {
  return `
      <div class="order-card">
        <div class="details">
          <p><b>${escapeHtml(o.productName)}</b> &times; ${o.quantity} — ${money(o.price * o.quantity)}</p>
          <p>👤 ${escapeHtml(o.buyerName)} | 📞 ${escapeHtml(o.phone)}</p>
          <p>📍 ${escapeHtml(o.address)}</p>
          <p>🕒 ${new Date(o.createdAt).toLocaleString("en-PK")}</p>
        </div>
        <select class="status-select" onchange="updateStatus('${o._id}', this.value)">
          <option ${o.status === "Pending" ? "selected" : ""}>Pending</option>
          <option ${o.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
          <option ${o.status === "Delivered" ? "selected" : ""}>Delivered</option>
        </select>
      </div>`;
}

async function loadOrders() {
  const list = document.getElementById("ordersList");
  list.innerHTML = "Loading...";

  try {
    const res = await fetch(`${API}/orders`);
    const orders = await res.json();

    if (orders.length === 0) {
      list.innerHTML = `<p class="empty-text">Abhi tak koi order nahi aaya.</p>`;
      return;
    }

    list.innerHTML = orders.map(orderCardHTML).join("");
  } catch (err) {
    list.innerHTML = `<p class="empty-text">Error: ${err.message}</p>`;
  }
}

async function updateStatus(id, status) {
  try {
    await fetch(`${API}/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  } catch (err) {
    alert("Status update nahi ho saka: " + err.message);
  }
}

// ---------- REVIEWS ----------
async function loadReviews() {
  const list = document.getElementById("reviewsList");
  list.innerHTML = "Loading...";

  try {
    const res = await fetch(`${API}/reviews`);
    const reviews = await res.json();

    if (reviews.length === 0) {
      list.innerHTML = `<p class="empty-text">Abhi tak koi review nahi aaya.</p>`;
      return;
    }

    list.innerHTML = reviews
      .map(
        (r) => `
      <div class="review-card">
        <div class="details">
          <p><b>${escapeHtml(r.name)}</b> — ${"⭐".repeat(r.rating)} <span class="rev-product">(${escapeHtml(r.product?.name || "Product")})</span></p>
          <p class="rev-comment">${escapeHtml(r.comment || "")}</p>
          <p>🕒 ${new Date(r.createdAt).toLocaleString("en-PK")}</p>
        </div>
        <button class="del-btn" onclick="deleteReview('${r._id}')">Delete</button>
      </div>`
      )
      .join("");
  } catch (err) {
    list.innerHTML = `<p class="empty-text">Error: ${err.message}</p>`;
  }
}

async function deleteReview(id) {
  if (!confirm("Review delete karein?")) return;
  try {
    await fetch(`${API}/reviews/${id}`, { method: "DELETE" });
    loadReviews();
  } catch (err) {
    alert("Delete nahi ho saka: " + err.message);
  }
}

// ---------- SITE SETTINGS ----------
const settingsForm = document.getElementById("settingsForm");
const settingsMsg = document.getElementById("settingsMsg");

async function loadSettings() {
  settingsMsg.textContent = "";
  try {
    const [config, products] = await Promise.all([
      fetch(`${API}/config`).then((r) => r.json()),
      fetch(`${API}/products`).then((r) => r.json()),
    ]);

    const splashSelect = document.getElementById("splashProductSelect");
    splashSelect.innerHTML =
      '<option value="">-- Product chunein --</option>' +
      products.map((p) => `<option value="${p._id}">${escapeHtml(p.name)}</option>`).join("");

    Object.entries(config).forEach(([key, value]) => {
      const el = settingsForm.elements[key];
      if (!el) return;
      if (el.type === "checkbox") {
        el.checked = !!value;
      } else if (key === "splashProduct") {
        el.value = value && value._id ? value._id : value || "";
      } else if (el.tagName !== "SELECT" || el.type === "select-one") {
        if (el.type === "file") return;
        el.value = value ?? "";
      }
    });
  } catch (err) {
    settingsMsg.textContent = "❌ " + err.message;
    settingsMsg.classList.add("error");
  }
}

settingsForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  settingsMsg.textContent = "";
  settingsMsg.className = "msg";

  const formData = new FormData(settingsForm);
  formData.set("splashEnabled", settingsForm.elements["splashEnabled"].checked ? "true" : "false");

  try {
    const res = await fetch(`${API}/config`, { method: "PUT", body: formData });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Save nahi ho saka");

    settingsMsg.textContent = "✅ Settings save ho gayi!";
    settingsMsg.classList.add("success");
  } catch (err) {
    settingsMsg.textContent = "❌ " + err.message;
    settingsMsg.classList.add("error");
  }
});

// initial load
loadDashboard();
