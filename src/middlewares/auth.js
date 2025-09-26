const jwt = require("jsonwebtoken");


function auth(req, res, next) {
  const token = req.cookies.authcookie;
  if (!token) {
    return res.status(401).send("Unauthorized: Token tidak ditemukan");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("JWT Error:", err.message);
    return res.status(401).send("Unauthorized: Token tidak valid");
  }
}

module.exports = auth;