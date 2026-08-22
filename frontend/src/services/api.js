const API_URL='http://localhost:3000/api/auth/login'

export const user_login=async (email,password)=>{
    const response= await fetch(API_URL,{
        method: "POST",
        headers:{
             "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    });
    return response;
};

export const user_register=async (name,email,password)=>{
    const response= await fetch('http://localhost:3000/api/auth/register',{
        method: "POST",
        headers:{
             "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            password
        })
    });
    return response;
};

export const otp_verify=async(email,otp)=>{
    const response=await fetch('http://localhost:3000/api/auth/otp_verify',{
         method: "POST",
        headers:{
             "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            otp
        })
    });
    return  response;
};

