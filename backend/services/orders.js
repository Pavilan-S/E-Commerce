const express = require("express");
const connectDB = require("../db");

const router = express.Router();

router.post("/", async (req,res) => {
    const orderData = req.body;
    try {
        const db = await connectDB();
        const collection = db.collection("orders");
        await collection.insertOne(orderData);
        res.status(201).json({ success: true, message: "Order placed successfully" });
    }
    catch(err) {
        console.error("Error placing order:", err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});
router.get("/", async (req, res) => {
    const { userId } = req.query;
    try {
        const db = await connectDB();
        const collection = db.collection("orders");
        const userOrders = await collection.find({ userId: userId }).toArray();
        res.json(userOrders);
    } catch (err) {
        console.error("Error fetching orders:", err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});
router.delete("/:_id", async (req, res) => {
    const { _id } = req.params;
    try {
        const db = await connectDB();
        const collection = db.collection("orders");
        const result = await collection.deleteOne({ _id: _id });
        if (result.deletedCount === 0) {
            return res.status(404).json({ success: false, error: "Order not found" });
        }
        res.json({ success: true, message: "Order deleted successfully" });
    }
    catch (err) {
        console.error("Error deleting order:", err);
        res.status(500).json({ success: false, error: "Server error" });
    }  
});
module.exports = router;