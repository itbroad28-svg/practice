const API = "/api";

// ---------- TAB SWITCHING ----------
const tabBtns = document.querySelectorAll(".tab-btn");
const tabSections = document.querySelectorAll(".tab-section");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    tabSections.forEach((s) => s.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");

    if (btn.dataset.tab === "products") loadProducts();
    if (btn.dataset.tab === "orders") loadOrders();
  });
});

function money(n) {
  return "Rs. " + Math.round(n).toLocaleString("en-PK");
}

function isDiscountActive(p) {
  if (!p.discountPercent || p.discountPercent <= 0) return false;
  if (p.discountEndsAt && new Date(p.discountEndsAt).getTime() < Date.now()) return false;
  return true;
}

// ---------- ADD PRODUCT (form submit) ----------
const productForm = document.getElementById("productForm");
const formMsg = document.getElementById("formMsg");

// ---------- INSTANT IMAGE PREVIEW ----------
const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");
imageInput.addEventListener("change", () => {
  const file = imageInput.files && imageInput.files[0];
  if (!file) {
    imagePreview.classList.add("hidden");
    imagePreview.src = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    imagePreview.src = e.target.result;
    imagePreview.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
});

productForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  formMsg.textContent = "";
  formMsg.className = "msg";

  const formData = new FormData(productForm);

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
    imagePreview.classList.add("hidden");
    imagePreview.src = "";
  } catch (err) {
    formMsg.textContent = "❌ " + err.message;
    formMsg.classList.add("error");
  }
});

// ---------- LOAD ALL PRODUCTS ----------
async function loadProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "Loading...";

  try {
    const res = await fetch(`${API}/products`);
    const products = await res.json();

    if (products.length === 0) {
      grid.innerHTML = `<p class="empty-text">Abhi tak koi product upload nahi hua.</p>`;
      document.getElementById("featuredCount").textContent = "";
      return;
    }

    const featuredTotal = products.filter((p) => p.isFeatured).length;
    document.getElementById("featuredCount").textContent = `⭐ ${featuredTotal} product${featuredTotal === 1 ? "" : "s"} featured (homepage sirf top 6 dikhayega)`;

    grid.innerHTML = products
      .map((p) => {
        const active = isDiscountActive(p);
        return `
      <div class="product-card">
        <div class="product-media">
          <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/220x160?text=No+Image'" />
          ${active ? `<span class="discount-badge">-${p.discountPercent}%</span>` : ""}
          ${p.isFeatured ? `<span class="featured-badge">⭐ Featured</span>` : ""}
        </div>
        <div class="info">
          <h3>${p.name}</h3>
          <div class="price-row">
            <span class="price">${money(p.finalPrice)}</span>
            ${active ? `<span class="price-old">${money(p.price)}</span>` : ""}
          </div>
          ${active && p.discountEndsAt ? `<p class="offer-until">Offer khatam: ${new Date(p.discountEndsAt).toLocaleString("en-PK")}</p>` : ""}
          <p class="desc">${p.description || ""}</p>
          <p class="stock-line">Stock: ${p.stock ?? "-"} &nbsp;|&nbsp; ⭐ ${p.rating ?? 5} (${p.numReviews ?? 0} reviews)</p>
          <div class="card-actions">
            <button class="btn-outline" onclick='toggleFeatured("${p._id}", ${!p.isFeatured})'>${p.isFeatured ? "Unfeature" : "Feature"}</button>
            <button class="btn-outline" onclick='openEditModal(${JSON.stringify(p).replace(/'/g, "&apos;")})'>Offer</button>
            <button class="del-btn" onclick="deleteProduct('${p._id}')">Delete</button>
          </div>
        </div>
      </div>`;
      })
      .join("");
  } catch (err) {
    grid.innerHTML = `<p class="empty-text">Error: ${err.message}</p>`;
  }
}

async function toggleFeatured(id, nextValue) {
  try {
    const res = await fetch(`${API}/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isFeatured: nextValue }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Update fail ho gaya");
    loadProducts();
  } catch (err) {
    alert("Feature toggle nahi ho saka: " + err.message);
  }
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

// ---------- EDIT DISCOUNT MODAL ----------
const editModal = document.getElementById("editModal");
const editForm = document.getElementById("editForm");
const editMsg = document.getElementById("editMsg");

function openEditModal(p) {
  editMsg.textContent = "";
  editMsg.className = "msg";
  document.getElementById("editProductId").value = p._id;
  document.getElementById("editIsFeatured").checked = !!p.isFeatured;
  document.getElementById("editDiscountPercent").value = p.discountPercent || "";
  document.getElementById("editDiscountEndsAt").value = p.discountEndsAt
    ? new Date(p.discountEndsAt).toISOString().slice(0, 16)
    : "";
  editModal.classList.remove("hidden");
}
document.getElementById("closeEditModal").addEventListener("click", () => editModal.classList.add("hidden"));
editModal.addEventListener("click", (e) => {
  if (e.target === editModal) editModal.classList.add("hidden");
});

editForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("editProductId").value;
  const discountPercent = document.getElementById("editDiscountPercent").value;
  const discountEndsAt = document.getElementById("editDiscountEndsAt").value;
  const isFeatured = document.getElementById("editIsFeatured").checked;

  try {
    const res = await fetch(`${API}/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ discountPercent, discountEndsAt, isFeatured }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Update fail ho gaya");

    editMsg.textContent = "✅ Offer update ho gaya!";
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

// ---------- LOAD ALL ORDERS ----------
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

    list.innerHTML = orders
      .map(
        (o) => `
      <div class="order-card">
        <div class="details">
          <p><b>${o.productName}</b> &times; ${o.quantity} — ${money(o.price * o.quantity)}</p>
          <p>👤 ${o.buyerName} | 📞 ${o.phone}</p>
          <p>📍 ${o.address}</p>
          <p>🕒 ${new Date(o.createdAt).toLocaleString("en-PK")}</p>
        </div>
        <select class="status-select" onchange="updateStatus('${o._id}', this.value)">
          <option ${o.status === "Pending" ? "selected" : ""}>Pending</option>
          <option ${o.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
          <option ${o.status === "Delivered" ? "selected" : ""}>Delivered</option>
        </select>
      </div>`
      )
      .join("");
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

// initial load
loadProducts();
