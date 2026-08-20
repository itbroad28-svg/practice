const express = require("express");
const Review = require("../models/Review");
const Product = require("../models/Product");

const router = express.Router();

async function recomputeRating(productId) {
  const reviews = await Review.find({ product: productId });
  const count = reviews.length;
  const avg = count ? reviews.reduce((sum, r) => sum + r.rating, 0) / count : 0;
  await Product.findByIdAndUpdate(productId, {
    ratingAvg: Math.round(avg * 10) / 10,
    ratingCount: count,
  });
}

// ---------- CREATE review (customer product par review deta hai) ----------
router.post("/", async (req, res) => {
  try {
    const { productId, name, rating, comment } = req.body;
    if (!productId || !name || !rating) {
      return res.status(400).json({ message: "Naam aur rating zaroori hai" });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product nahi mila" });

    const review = new Review({ product: productId, name, rating: Number(rating), comment });
    const saved = await review.save();

    await recomputeRating(productId);

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- GET reviews for a product ----------
router.get("/product/:productId", async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- GET all reviews (Admin moderation) ----------
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find().populate("product", "name").sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- DELETE review (Admin) ----------
router.delete("/:id", async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ message: "Review nahi mila" });

    await recomputeRating(review.product);

    res.json({ message: "Review delete ho gaya" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
