const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const verifyToken = require("../middleware/verifytoken"); // ✅ तुमच्या फोल्डरमध्ये verifytoken.js आहे
const uploadController = require("../controllers/uploadController");

// Storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "Uploads/"); // ✅ make sure "Uploads" folder exists (capital U in your folder)
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Main upload route
router.post("/", verifyToken, upload.single("file"), uploadController);

module.exports = router;
