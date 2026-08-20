const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Product = require("../models/Product");

const router = express.Router();

// ---------- multer setup (image upload) ----------
const uploadDir = path.join(__dirname, "..", "public", "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|gif/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    if (ext) return cb(null, true);
    cb(new Error("Sirf image files (jpg, png, webp, gif) allowed hain"));
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

// up to 3 gallery images per product
const uploadImages = upload.array("images", 3);

// ---------- CREATE product (Admin uploads product) ----------
router.post("/", uploadImages, async (req, res) => {
  try {
    const { name, price, description, discountPercent, discountEndsAt, stock, category } = req.body;
    if (!name || !price) {
      return res.status(400).json({ message: "Name aur Price zaroori hain" });
    }

    const images = (req.files || []).map((f) => `/uploads/${f.filename}`);

    const product = new Product({
      name,
      price,
      description,
      images,
      image: images[0] || "",
      category: category || null,
      discountPercent: discountPercent ? Number(discountPercent) : 0,
      discountEndsAt: discountEndsAt ? new Date(discountEndsAt) : null,
      stock: stock !== undefined && stock !== "" ? Number(stock) : 50,
    });

    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- GET all products (Store + Admin list) ----------
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    const products = await Product.find(filter).populate("category", "name image").sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- GET single product ----------
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category", "name image");
    if (!product) return res.status(404).json({ message: "Product nahi mila" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- UPDATE product (Admin: edit price / discount / details) ----------
router.put("/:id", uploadImages, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product nahi mila" });

    const { name, price, description, discountPercent, discountEndsAt, stock, removeDiscount, category } = req.body;

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = Number(price);
    if (description !== undefined) product.description = description;
    if (stock !== undefined && stock !== "") product.stock = Number(stock);
    if (category !== undefined) product.category = category || null;

    if (removeDiscount === "true") {
      product.discountPercent = 0;
      product.discountEndsAt = null;
    } else {
      if (discountPercent !== undefined) product.discountPercent = Number(discountPercent);
      if (discountEndsAt !== undefined) product.discountEndsAt = discountEndsAt ? new Date(discountEndsAt) : null;
    }

    if (req.files && req.files.length > 0) {
      // remove old images from disk
      (product.images || []).forEach((img) => {
        const oldPath = path.join(__dirname, "..", "public", img);
        fs.unlink(oldPath, () => {});
      });
      const images = req.files.map((f) => `/uploads/${f.filename}`);
      product.images = images;
      product.image = images[0] || "";
    }

    const saved = await product.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- DELETE product (Admin) ----------
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product nahi mila" });

    // remove image files from disk
    (product.images && product.images.length ? product.images : [product.image]).forEach((img) => {
      if (!img) return;
      const imgPath = path.join(__dirname, "..", "public", img);
      fs.unlink(imgPath, () => {});
    });

    res.json({ message: "Product delete ho gaya" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
