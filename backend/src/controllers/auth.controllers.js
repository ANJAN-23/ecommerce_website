import { getuserbyemail } from "../models/user.models.js";
import bcrypt from "bcrypt";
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
        const otp = crypto.randomInt(100000, 1000000);
        await sendOTP(email, otp);
    }catch(error){
        console.error()
    }
};