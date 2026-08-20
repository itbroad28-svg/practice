const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const SiteConfig = require("../models/SiteConfig");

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
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// singleton helper — pehli hi baar config record na ho to default bana dein
async function getOrCreateConfig() {
  let config = await SiteConfig.findOne();
  if (!config) config = await SiteConfig.create({});
  return config;
}

// ---------- GET site config (header/footer/splash) ----------
router.get("/", async (req, res) => {
  try {
    const config = await getOrCreateConfig();
    const populated = await config.populate("splashProduct");
    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- UPDATE site config (Admin: Site Settings tab) ----------
router.put("/", upload.single("logoImage"), async (req, res) => {
  try {
    const config = await getOrCreateConfig();
    const fields = [
      "siteName",
      "logoEmoji",
      "topBarText",
      "splashEnabled",
      "splashProduct",
      "splashTagline",
      "splashDurationMs",
      "footerAbout",
      "footerPhone",
      "footerEmail",
      "footerAddress",
      "footerFacebook",
      "footerInstagram",
      "footerWhatsapp",
      "copyrightText",
    ];

    fields.forEach((f) => {
      if (req.body[f] === undefined) return;
      if (f === "splashEnabled") {
        config[f] = req.body[f] === "true" || req.body[f] === true;
      } else if (f === "splashDurationMs") {
        config[f] = Number(req.body[f]) || config[f];
      } else if (f === "splashProduct") {
        config[f] = req.body[f] || null;
      } else {
        config[f] = req.body[f];
      }
    });

    if (req.file) {
      if (config.logoImage) {
        const oldPath = path.join(__dirname, "..", "public", config.logoImage);
        fs.unlink(oldPath, () => {});
      }
      config.logoImage = `/uploads/${req.file.filename}`;
    }

    const saved = await config.save();
    const populated = await saved.populate("splashProduct");
    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
