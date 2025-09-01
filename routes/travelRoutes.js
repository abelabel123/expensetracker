const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload"); // your multer config
const { createTravel } = require("../controllers/travelController");

// 👇 use upload.single("proof") to handle one file upload
router.post("/api/travel", upload.single("proof"), createTravel);

module.exports = router;
