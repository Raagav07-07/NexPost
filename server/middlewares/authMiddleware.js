const express = require("express");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const app = express();
app.use(cookieParser());
const authenticate=(req,res,next)=>{
    const token=req.cookies.jwt;
    if(!token){
        return res.status(401).json({message:"Invalid Login"});
    }
    try{
        const decoded=jwt.verify(token,"thiru the conqueror")
        req.user=decoded
        next();
    }
    catch(err){
        res.status(401).json({message:"Invalid Login"});
    }
}
module.exports=authenticate