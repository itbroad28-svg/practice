const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");

const router = express.Router();

// ---------- CREATE order (User "Buy" karta hai to yahan save hota hai) ----------
router.post("/", async (req, res) => {
  try {
    const { productId, buyerName, phone, address, quantity } = req.body;

    if (!productId || !buyerName || !phone || !address) {
      return res.status(400).json({ message: "Sari details bharna zaroori hai" });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product nahi mila" });

    // charge the live discounted price (if a sale is active), not the original price
    const chargedPrice = product.finalPrice;

    const order = new Order({
      product: product._id,
      productName: product.name,
      price: chargedPrice,
      quantity: quantity || 1,
      buyerName,
      phone,
      address,
    });

    const saved = await order.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- GET all orders (Admin dashboard) ----------
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- UPDATE order status (Admin: Pending -> Confirmed -> Delivered) ----------
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ message: "Order nahi mila" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- DELETE order ----------
router.delete("/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: "Order nahi mila" });
    res.json({ message: "Order delete ho gaya" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
