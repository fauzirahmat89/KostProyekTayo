const express = require("express");
const multer = require("multer");
const auth = require("../middlewares/auth");
const jwt = require("jsonwebtoken");
const router = express.Router();
const upload = multer({ dest: "uploads/" });
const Penyewa = require('../models/Penyewa');

// Homepage
router.post("/LoginAdmin",async (req, res) => {
    const {userName, password} = req.body

    if(userName === "admin" && password === "KostJaya"){
        
        const token = jwt.sign({userName, password}, process.env.JWT_SECRET)
            
        res.cookie('authcookie', token, {maxAge: 900000, httpOnly: true,})
        res.send({ message: 'Login berhasil' });
    }else{
        res.status(400).json({error})
    }
});

router.get("/logout", (req, res) => {
  res.clearCookie("token"); // hapus cookie token
  res.redirect("/page/LoginAdmin"); // arahkan ke login page
});

// Tambah penyewa baru
router.post('/penyewa', auth, async (req, res) => {
  try {
    const { nama, gmail, noTelp, tanggalSewa, status } = req.body;

    const penyewa = new Penyewa({
      nama,
      gmail,
      noTelp,
      tanggalSewa,
      status,
    });

    const saved = await penyewa.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update penyewa berdasarkan ID
  router.put('/penyewa/:id', auth, async (req, res) => {
    try {
      const { id } = req.params;

      const updateData = {
        nama: req.body.nama,
        gmail: req.body.gmail,
        noTelp: req.body.noTelp,
        tanggalSewa: req.body.tanggalSewa,
        status: req.body.status,
      };

      const updated = await Penyewa.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
      );

      if (!updated) {
        return res.status(404).json({ message: 'Penyewa tidak ditemukan' });
      }

      res.json(updated);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });


// Ambil semua penyewa
router.get('/penyewa', auth, async (req, res) => {
  try {
    const data = await Penyewa.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/penyewa/delete', auth, async (req, res) => {
  try {
    const id = req.body.id;
    const data = await Penyewa.findByIdAndDelete(id);
    if (!data) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }
    res.redirect('/page/penyewa');
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



module.exports = router;