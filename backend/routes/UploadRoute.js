const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const verifyToken = require("../middleware/verifytoken");
const uploadController = require("../controllers/uploadController");
const Upload = require("../models/Upload"); // MongoDB model

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "Uploads/"); // make sure "Uploads" folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// POST /api/upload → upload file
router.post("/", verifyToken, upload.single("file"), uploadController);

// GET /api/uploads → fetch user upload history
router.get("/uploads", verifyToken, async (req, res) => {
  try {
    const uploads = await Upload.find({ userId: req.user.id }).sort({ uploadDate: -1 });
    res.json(uploads);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
