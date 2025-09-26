const express = require("express");
const multer = require("multer");
const auth = require("../middlewares/auth");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Homepage
router.get("/InsertJadwal", auth,(req, res) => {
  res.render("index", { title: "Express Init Project" });
});

router.get("/LoginAdmin",(req, res) => {
  res.render("login");
});

router.get("/form", auth,(req, res) => {
  res.render("admin/formPengisianJadwal", { user: req.user });
});

module.exports = router;