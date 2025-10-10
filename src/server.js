require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const csrf = require("csurf");
const connectDB = require("./config/db");
const path = require("path");
const app = express();

// DB Connect
connectDB();

//nodemailer
require('./config/mailer'); // otomatis jalan

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CSRF Protection
app.use(csrf({ cookie: true }));

// View Engine
app.use(express.static(path.join(__dirname, 'public')));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
const routes = require("./routes/index");
const page = require('./routes/page');
const API = require('./routes/api');
app.use("/", routes);
app.use("/page", page);
app.use("/api", API);

app.get("/csrf-token", (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// Error Handler (CSRF)
app.use((err, req, res, next) => {
  if (err.code === "EBADCSRFTOKEN") {
    res.status(403).json({ msg: "Invalid CSRF Token" });
  } else {
    next(err);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));