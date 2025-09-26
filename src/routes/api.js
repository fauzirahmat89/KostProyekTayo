const express = require("express");
const multer = require("multer");
const auth = require("../middlewares/auth");
const jwt = require("jsonwebtoken");
const router = express.Router();
const upload = multer({ dest: "uploads/" });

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



module.exports = router;