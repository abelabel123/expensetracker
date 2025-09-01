const express = require("express");
const multer = require("multer");
const { createOtherExpense } = require("../controllers/otherController"); // 👈 make sure path is correct

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post("/api/other", upload.single("proof"), createOtherExpense);

module.exports = router;
