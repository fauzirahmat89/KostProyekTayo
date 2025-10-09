const express = require("express");
const multer = require("multer");
const auth = require("../middlewares/auth");
const Penyewa = require('../models/Penyewa');

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Homepage
router.get("/InsertJadwal", auth,(req, res) => {
  res.render("index", { title: "Express Init Project" });
});

router.get("/LoginAdmin",(req, res) => {
  res.render("login");
});

router.get("/penyewa", async (req, res) => {
  try {
    const penyewas = await Penyewa.find();
    res.render('admin/penyewa', { title: 'Daftar Penyewa', penyewas, csrfToken: req.csrfToken()   });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get('/getFormTambahPenyewa', (req, res) => {
  res.render('admin/tambahPenyewa', { title: 'Tambah Penyewa' });
});

router.get('/getFormEditPenyewa', async (req, res) => {
  let id = req.query.id;
  try {
    const penyewa = await Penyewa.findById(id)
    res.render('admin/editPenyewa', { title: 'Edit Penyewa', penyewa: penyewa});
  } catch (error) {
    
  }
});

module.exports = router;