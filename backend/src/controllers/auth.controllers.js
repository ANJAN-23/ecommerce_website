import { getuserbyemail } from "../models/user.models.js";
import { createuser } from "../models/user.models.js";
import { user_verification } from "../models/user.models.js";
import { sendOtp } from "../services/email.services.js";
import bcrypt from "bcrypt";
import crypto from"crypto"
export const user_login = async(req,res)=>{
  try{
    const {email,password}=req.body;
    const user_data= await getuserbyemail(email);

    if(!user_data)
    {
        return res.status(401).json({
            message: "wrong credentials"
        });
    }

    const check_password=await bcrypt.compare(password,user_data.password);

    if(!check_password)
    {
        return res.status(401).json({
            message: "wrong credentials"
        });
    }
    return res.status(200).json({
        message: "login successful"
    });
    } catch(error){
        console.error("login error:",error);

        return res.status(500).json({
            message:"Internal Server Error"
        });
    }

};

export const user_registration = async (req,res) =>{
    try{
        const {name,email,password}=req.body;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
               message: "Invalid email format"
            });
        }
        const existingUser = await getuserbyemail(email);

        if (existingUser) {
            if(existingUser.email_verified)
            {
            return res.status(409).json({
                message: "Email already registered"
            });
            }
            else{
                
            }
        }
        const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

        if (!passwordRegex.test(password)) {
        return res.status(400).json({
            message: "Password must contain at least 8 characters, uppercase, lowercase, number and special character"
        });
        }

        const hashedpassword=await bcrypt.hash(password,10);
        const otp = crypto.randomInt(100000, 1000000);
        const hashedOtp= await bcrypt.hash(String(otp),10);
        const otpExpires=new Date(Date.now() + 10*60*1000);
        const otpSendAt=new Date();
        const user=await createuser(
            name,
            email,
            hashedpassword,
            hashedOtp,
            otpExpires,
            otpSendAt
        );
        if(!user)
        {
            return res.status(409).json({
                message: "user not created"
            });
        }
        await sendOtp(email, otp);
        return res.status(200).json({
            message:"user created successfuly"
        });
    }catch(error){
        console.error("registration failed:",error);

        return res.status(500).json({
            message:"Internal Server Error"
        });
    }

};
export const otp_verification = async (req, res) => {
    try {
        const user = req.body;

        console.log("Email received:", user.email);
        console.log("OTP received:", user.otp);

        const registered_user = await getuserbyemail(user.email);

        console.log("Database user:", registered_user);

        if (!registered_user) {
            return res.status(404).json({
                message: "user did not exist"
            });
        }

        const valid_or_not = await bcrypt.compare(
            String(user.otp),
            registered_user.email_otp_hash
        );

        if (!valid_or_not) {
            return res.status(401).json({
                message: "wrong otp entered"
            });
        }

        await user_verification(registered_user.id);

        return res.status(200).json({
            message: "user verified successfully"
        });

    } catch (error) {
        console.error("Verification error:", error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};