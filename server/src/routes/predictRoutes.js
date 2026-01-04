// server/src/routes/predictRoutes.js
/*
const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer(); // for in-memory file uploads

const {
  predictCrop,
  predictDisease,
  getHistory,
  downloadHistoryPdf,
} = require("../controllers/predictController");

// Optionally, protect routes later with auth middleware
// const auth = require("../middleware/authMiddleware");
*//*

*/

const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer();

const {
  predictCrop,
  predictDisease,
  getHistory,
  downloadHistoryPdf,
} = require("../controllers/predictController");

router.post("/crop", predictCrop);
router.post("/disease", upload.single("image"), predictDisease);
router.get("/history", getHistory);
router.get("/download", downloadHistoryPdf);

module.exports = router;
