const express = require("express");
const multer = require("multer");
const auth = require("../middlewares/auth");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Homepage
router.get("/", (req, res) => {
  res.render("index", { title: "Express Init Project", phone :"6282142650201" });
});

// Upload file
router.post("/upload", upload.single("file"), (req, res) => {
  res.json({ file: req.file });
});

module.exports = router;