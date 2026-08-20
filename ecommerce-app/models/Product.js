const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true }, // regular / original price
    description: { type: String, default: "" },
    image: { type: String, default: "" }, // cover image, e.g. /uploads/xxxx.jpg (kept for backward compat)
    images: { type: [String], default: [] }, // up to 3 gallery images, images[0] === image
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null },
    discountPercent: { type: Number, default: 0, min: 0, max: 95 },
    discountEndsAt: { type: Date, default: null }, // null = no expiry (discount stays until admin removes it)
    stock: { type: Number, default: 50, min: 0 },
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// ---------- helper: is the discount currently live? ----------
productSchema.methods.isDiscountActive = function () {
  if (!this.discountPercent || this.discountPercent <= 0) return false;
  if (this.discountEndsAt && new Date(this.discountEndsAt).getTime() < Date.now()) return false;
  return true;
};

// ---------- virtual: final price after discount ----------
productSchema.virtual("finalPrice").get(function () {
  if (this.isDiscountActive()) {
    const discounted = this.price - (this.price * this.discountPercent) / 100;
    return Math.round(discounted);
  }
  return this.price;
});

// ---------- virtual: is discount active (sent to frontend) ----------
productSchema.virtual("discountActive").get(function () {
  return this.isDiscountActive();
});

productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Product", productSchema);
