const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Category = require("../models/Category");
const Product = require("../models/Product");

const router = express.Router();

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
  limits: { fileSize: 5 * 1024 * 1024 },
});

// ---------- CREATE category (name + pic) ----------
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, sortOrder } = req.body;
    if (!name) return res.status(400).json({ message: "Category ka naam zaroori hai" });

    const category = new Category({
      name,
      image: req.file ? `/uploads/${req.file.filename}` : "",
      sortOrder: sortOrder ? Number(sortOrder) : 0,
    });
    const saved = await category.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- GET all categories ----------
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find().sort({ sortOrder: 1, createdAt: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- UPDATE category ----------
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category nahi mili" });

    const { name, sortOrder } = req.body;
    if (name !== undefined) category.name = name;
    if (sortOrder !== undefined) category.sortOrder = Number(sortOrder);

    if (req.file) {
      if (category.image) {
        const oldPath = path.join(__dirname, "..", "public", category.image);
        fs.unlink(oldPath, () => {});
      }
      category.image = `/uploads/${req.file.filename}`;
    }

    const saved = await category.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- DELETE category ----------
router.delete("/:id", async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: "Category nahi mili" });

    if (category.image) {
      const imgPath = path.join(__dirname, "..", "public", category.image);
      fs.unlink(imgPath, () => {});
    }

    // is category ke products ko "uncategorized" kar dein
    await Product.updateMany({ category: category._id }, { $set: { category: null } });

    res.json({ message: "Category delete ho gayi" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
