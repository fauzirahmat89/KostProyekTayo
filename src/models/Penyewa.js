const mongoose = require('mongoose');

const penyewaSchema = new mongoose.Schema({
  nama: {
    type: String,
    required: true,
    trim: true,
  },
  gmail: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Format email tidak valid'],
  },
  noTelp: {
    type: String,
    required: true,
    match: [/^[0-9]+$/, 'Nomor telepon hanya boleh angka'],
  },
  tanggalSewa: {
    type: Date,
    required: true,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ['menyewa', 'berhentiMenyewa'],
    default: 'menyewa',
  },
}, {
  timestamps: true // otomatis tambah createdAt dan updatedAt
});

module.exports = mongoose.model('Penyewa', penyewaSchema);