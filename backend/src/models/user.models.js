import db from "../config/db.js";

export const createuser=async (
            name,
            email,
            hashedpassword,
            hashedOtp,
            otpExpires,
            otpSendAt) =>{
                const insert_value=await db.query(
                   `insert into users(name,email,password,email_otp_hash,email_otp_expires,otp_send_at) 
                    values($1,$2,$3,$4,$5,$6)
                    returning *`,
                     [
                        name,
                        email,
                        hashedpassword,
                        hashedOtp,
                        otpExpires,
                        otpSendAt
                     ]
                );

                return insert_value.rows[0];
            };

export const user_verification=async (userID)=>{
               const verify=await db.query(
                 `update users
                  set email_verified=true
                  where id=$1
                  returning *`,
                  [userID]
               );

                return verify.rows[0];     
            };

export const getuserbyemail=async(email)=>{
               const finduser=await db.query(`select * from users where email=$1 `,[email]);

               return finduser.rows[0];
};
        