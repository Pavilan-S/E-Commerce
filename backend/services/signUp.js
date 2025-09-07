const fs = require("fs");
const express = require("express");
const router = express.Router();
const connectDB = require("../db");
const path = require("path");

router.post("/",async (req, res) => {
  const userDetails = req.body;
  if (!userDetails.name || !userDetails.password || !userDetails.email || !userDetails._id) {
    return res.status(400).json({success:false, error: "Name, password, and userId are required" });
  }
  try{
    const db = await connectDB();
    const existingUser = await db.collection("users").findOne({ name: userDetails.name });
    if (existingUser) {
      return res.status(409).json({success:false, error: "Username already exists" });
    }
    await db.collection("users").insertOne(userDetails);
    res.status(201).json({success:true, message: "User created successfully" });
  }catch(error){
    console.error("Error during sign up:", error);
    res.status(500).json({success:false, error: "Internal server error" });
  }
});

module.exports = router;
