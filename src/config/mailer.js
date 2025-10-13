const nodemailer = require("nodemailer");
const cron = require("node-cron");
const Penyewa = require("../models/Penyewa");

// --- transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

async function cekDanKirimEmail() {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // pakai lokal time

  // target = hari ini + 2
  const target = addDays(today, 2);

  // rentang hari target (00:00:00.000 – 23:59:59.999)
  const start = new Date(target);
  start.setHours(0, 0, 0, 0);

  const end = new Date(target);
  end.setHours(23, 59, 59, 999);

  // LOG biar kebaca jelas
  console.log("Target day local:", target.toString());
  console.log("Range:", start.toISOString(), "->", end.toISOString());

  // query range (BUKAN equal)
  const penyewas = await Penyewa.find({
    tanggalSewa: { $gte: start, $lt: end },
  });

  console.log("Hasil query:", penyewas.map(p => ({
    nama: p.nama,
    tanggalSewa: p.tanggalSewa?.toISOString()
  })));

  for (const p of penyewas) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: p.gmail,
    subject: "💌 Pengingat Sewa Anda",
    html: `
    <div style="
      font-family: 'Segoe UI', Arial, sans-serif;
      background: linear-gradient(135deg, #f0f9ff, #cbebff);
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 6px 16px rgba(0,0,0,0.1);
      color: #333;
      max-width: 480px;
      margin: auto;
    ">
      <h2 style="
        text-align:center;
        color:#0078d4;
        text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
      ">
        🌸 Reminder Sewa 🌸
      </h2>
      <p style="font-size:16px; line-height:1.6;">
        Halo <strong>${p.nama}</strong>,<br>
        Ini adalah pengingat lembut bahwa tanggal sewa Anda adalah:
      </p>

      <div style="
        background:#fff;
        border-radius:10px;
        padding:16px;
        margin:15px 0;
        box-shadow:0 4px 10px rgba(0,0,0,0.1);
        text-align:center;
      ">
        <span style="font-size:24px; font-weight:bold; color:#0078d4;">
          ${p.tanggalSewa.toLocaleDateString()}
        </span>
      </div>

      <p style="font-size:15px; line-height:1.5;">
        Jangan lupa untuk mempersiapkan keperluan Anda sebelum tanggal tersebut. 😊<br>
        Kami ucapkan terima kasih telah mempercayakan layanan kami.
      </p>

      <div style="text-align:center; margin-top:20px;">
        <a href="https://example.com" style="
          background-color:#0078d4;
          color:white;
          text-decoration:none;
          padding:10px 18px;
          border-radius:8px;
          box-shadow:0 3px 6px rgba(0,0,0,0.15);
          display:inline-block;
        ">
          Lihat Detail
        </a>
      </div>

      <p style="text-align:center; font-size:12px; color:#666; margin-top:25px;">
        Email ini dikirim otomatis, mohon tidak dibalas.
      </p>
    </div>
    `
  };


    await transporter.sendMail(mailOptions);
    console.log(`Email terkirim ke ${p.nama}`);
  }
}

// cron jam 20:33 WIB setiap hari
cron.schedule("23 19 * * *", () => {
  console.log("Cek email reminder…");
  cekDanKirimEmail().catch(console.error);
}, { timezone: "Asia/Jakarta" });

module.exports = transporter;
