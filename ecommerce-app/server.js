require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const configRoutes = require("./routes/configRoutes");

const app = express();

// ---------- Middlewares ----------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// uploaded images publicly accessible: http://localhost:5000/uploads/filename.jpg
app.use("/uploads", express.static(path.join(__dirname, "public", "uploads")));

// ---------- Serve the two frontend websites ----------
// Admin Dashboard  -> http://localhost:5000/admin
app.use("/admin", express.static(path.join(__dirname, "admin")));
// User Store       -> http://localhost:5000/  (or /store)
app.use("/", express.static(path.join(__dirname, "store")));
app.use("/store", express.static(path.join(__dirname, "store")));

// ---------- API Routes ----------
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/config", configRoutes);

// ---------- MongoDB connect + server start ----------
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ecommerce_db";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server chal raha hai: http://localhost:${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err.message));
