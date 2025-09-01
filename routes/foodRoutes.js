const express = require("express");
const multer = require("multer");
const { createFoodExpense } = require("../controllers/foodController"); // 👈 problem if not exported

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post("/api/food", upload.single("proof"), createFoodExpense);

module.exports = router;
