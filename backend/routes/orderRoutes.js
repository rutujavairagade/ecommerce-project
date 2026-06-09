const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// Place Order
router.post("/", async (req, res) => {
    const order = new Order(req.body);
    await order.save();
    res.json({ message: "Order Placed" });
});

// Get Orders
router.get("/", async (req, res) => {
    const orders = await Order.find();
    res.json(orders);
});

module.exports = router;