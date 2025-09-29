// JWT package import करतो
const jwt = require('jsonwebtoken');

// middleware route protection foor  admin 
const verifyTokenAndAdmin = (req, res, next) => {

  // Header मधून Authorization टोकन मिळवतो
  const authHeader = req.headers.authorization;

  // Check करतो की टोकन आहे का आणि तो Bearer टाइपचा आहे का
  if (authHeader && authHeader.startsWith("Bearer ")) {

    // टोकन 'Bearer ' नंतरचं भाग split करून काढतो
    const token = authHeader.split(" ")[1];

    // टोकन verify करतो using secret key
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {

      // जर टोकन invalid किंवा expired असेल
      if (err) {
        return res.status(403).json({ message: "Token is not valid" });
      }

      // जर user चा role "admin" नसेल तर access deny करतो
      if (decoded.role !== "admin") {
        return res.status(403).json({ message: "Access denied: Admins only" });
      }

      // decoded token (id, role etc) पुढच्या route मध्ये वापरण्यासाठी req.user मध्ये टाकतो
      req.user = decoded;

      // सगळं valid असेल तर पुढच्या middleware / route handler कडे control देतो
      next();
    });

  } else {
    // जर टोकन दिलेलंच नसेल (unauthenticated request)
    return res.status(401).json({ message: "You are not authenticated" });
  }
};

// या middleware ला export करतो वापरण्यासाठी
module.exports = verifyTokenAndAdmin;
