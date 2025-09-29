const express = require("express");
const router = express.Router();


const verifyTokenAndAdmin = require("../middleware/verifyTokenAndAdmin");


router.get("/dashboard", verifyTokenAndAdmin, (req, res) => {
  res.json({
    message: "Welcome Admin!",
    user: req.user // decoded token info
  });
});

module.exports = router;




