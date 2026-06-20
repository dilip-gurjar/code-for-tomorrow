const express=require("express");
const router=express.Router();

const {register, login, refreshToken}=require("../controller/authController.js");



router.post("/signup",register)
router.post("/login",login)
router.post("/refreshtoken",refreshToken)

module.exports=router;