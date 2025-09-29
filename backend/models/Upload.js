const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const verifyToken = require("../middleware/verifytoken");
const Upload = require("../models/Upload");

// Set up multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // folder path
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Upload Excel
router.post("/", verifyToken, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const { xColumn, yColumn, chartType } = req.body;

    const newUpload = new Upload({
      userId: req.user._id,       // ✅ userId from token
      filename: req.file.originalname,
      uploadDate: new Date(),
      xColumn,
      yColumn,
      chartType
    });

    await newUpload.save();

    res.status(201).json({ message: "File uploaded successfully!", data: newUpload });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upload failed", error: err.message });
  }
});

module.exports = router;
