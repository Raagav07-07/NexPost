const User=require("../models/User.js")
const Post=require("../models/Post.js")
const jwt=require("jsonwebtoken")

const MaxAge=3*24*60*60;
const createToken=(id)=>{
        return jwt.sign({id},"thiru the conqueror",{expiresIn:MaxAge});
}
const signup_get=(req,res)=>{
        res.send("signup get");
}
const signup_post=async (req,res)=>{
        const {email,password}=req.body;
        try{
        const user=await User.create({email,password});
        const token=createToken(user._id);
        res.cookie("jwt",token,{httpOnly:true,maxAge:MaxAge*1000});
        res.status(200).json(user._id);
        }
        catch(err){const errors=handleErrors(err); 
                //res.status(400).json({err});
                res.status(400).json({errors});
                }

}
const login_get=(req,res)=>{
        res.send("login get");
}
const login_post=async function (req,res){
        const{email,password}=req.body
        try{
        const user=await User.login(email,password)
        const token=createToken(user._id);
        res.cookie("jwt",token,{httpOnly:true,maxAge:MaxAge*1000});
        res.status(200).json(user._id);}
        catch(err){
        res.status(400).json({error:err})
        }
}


const post_schedule=(async function(req,res){
        const caption=req.body.caption
        const scheduled_time=new Date(req.body.scheduled_time)
        const status=req.body.status
        const token=req.headers.authorization.split(" ")[1];
        const decoded=jwt.verify(token,"thiru the conqueror")
        const userid=decoded.id
        const post={
            data:req.file.buffer,
            contentType: req.file.mimetype
        }
        const twitterObj=await User.findById(userid);
        if(!twitterObj){
                res.status(400).json({error:"Twitter account is not connected"});
        }
        const twitter=twitterObj.twitter
        const obj={
                userid,twitter,post,caption,scheduled_time,status
        }
        try{
                        const Posts= await Post.create(obj)
                        res.status(200).json(Posts._id)
        }
        catch(err){
                        console.log(err)
        }

})
module.exports={signup_get,signup_post,login_get,login_post,post_schedule};