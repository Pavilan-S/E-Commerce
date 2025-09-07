const express = require("express");
const connectDB = require("../db");
const router = express.Router();

// GET /products with pagination
router.get("/", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 15;
  const search = req.query.search || "";

  try {
    const db = await connectDB();
    const collection = db.collection("products");

    const query = search ? { name: { $regex: search, $options: "i" } } : {};
    const allProducts = await collection.find(query).toArray();

    const totalCount = allProducts.length;
    const totalPages = Math.ceil(totalCount / limit);

    const start = (page - 1) * limit;
    const paginatedProducts = allProducts.slice(start, start + limit);

    res.json({
      products: paginatedProducts,
      page,
      totalPages,
      totalCount,
    });
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});

// GET /products/:id
router.get("/:id", async (req, res) => {
  const { id } = req.params; // use string nanoid directly
  try {
    const db = await connectDB();
    const product = await db.collection("products").findOne({ _id: id }); // ✅ no ObjectId
    if (!product)
      return res.status(404).json({ success: false, error: "Product not found" });

    res.json(product);
  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});

module.exports = router;
