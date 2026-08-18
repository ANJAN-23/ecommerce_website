import express from "express"
import {user_login,user_registration,otp_verification} from "../controllers/auth.controllers.js"

const router=express.Router();
router.post("/register",user_registration);
router.post("/login",user_login);
router.post("/otp-verify",otp_verification);

export default router;