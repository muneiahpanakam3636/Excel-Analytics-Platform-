const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  console.log("🔐 Authorization Header:", authHeader);

  const token = authHeader?.split(" ")[1];

  if (!token) {
    console.log("🚫 No token provided");
    return res.status(401).json({ message: "Access Denied. No Token Provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Token Verified:", decoded);

    req.user = decoded;
    next();
  } catch (error) {
    console.error("❌ Invalid Token:", error.message);
    return res.status(401).json({ message: "Invalid Token." });
  }
};

module.exports = verifyToken;
