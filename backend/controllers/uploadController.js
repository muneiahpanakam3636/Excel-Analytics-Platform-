// backend/controllers/uploadController.js
const XLSX = require("xlsx");
const path = require("path");
const fs = require("fs");

const uploadController = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    console.log("📁 File received:", req.file.originalname);

    // Excel file path
    const filePath = path.join(__dirname, "..", "Uploads", req.file.filename);

    // Read Excel workbook
    const workbook = XLSX.readFile(filePath);

    // First sheet
    const sheetName = workbook.SheetNames[0];

    // Convert sheet to JSON
    const jsonData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

    // Send JSON response
    res.status(200).json({ success: true, data: jsonData });

    // Optional: delete file after parsing to clean server storage
    // fs.unlinkSync(filePath);

  } catch (err) {
    console.error("❌ Excel parse error:", err);
    res.status(500).json({ success: false, message: "Excel parse error" });
  }
};

module.exports = uploadController;
