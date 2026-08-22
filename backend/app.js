import pool from "./src/config/db.js";
import route from "./src/routes/auth.routes.js";
import express from "express";
import env from "dotenv";
import cors from "cors";
env.config();
const app=express();
const port=process.env.PORT || 4000;

app.use(express.json());
app.use(cors());

app.use("/api/auth",route);
app.get("/api",(req,res) =>{
    res.send("server is running");
});
app.listen(port,()=>{
    console.log(`Server is running at "http://localhost:${port}/api"`);
});