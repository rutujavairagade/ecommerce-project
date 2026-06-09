const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Get All Products
router.get("/", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// Add Product
router.post("/", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
});

module.exports = router;