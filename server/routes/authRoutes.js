const express = require("express");
const cookieParser = require("cookie-parser");
const authenticateUser = require("../middlewares/authMiddleware");
const app = express();
const router=express.Router()
const passport=require("passport")
const jwt=require("jsonwebtoken")
require("../config/passport");
app.use(cookieParser());
var fs=require("fs")
var path=require("path")
var multer=require("multer")
const storage=multer.memoryStorage();
var upload=multer({storage:storage})
const {signup_get,signup_post,login_get,login_post,post_schedule}=require("../controllers/authControllers.js")
router.get('/signup',signup_get);
router.post('/signup',signup_post);
router.get('/login',login_get);
router.post('/login',login_post);
router.post('/schedule-post',upload.single('image'),post_schedule)
router.get("/protected",authenticateUser,(req,res)=>{
    res.status(200).json({message:"Protected route",user:req.user})
})


router.get('/auth/twitter', passport.authenticate('twitter', { session: false }));
router.get('/auth/twitter/callback',
  passport.authenticate('twitter', { failureRedirect: 'http://localhost:5173/login', session: false }),
  (req, res) => {
    const token = jwt.sign({ id: req.user._id }, "thiru the conqueror", { expiresIn: '1d' });
    res.redirect(`http://localhost:5173/auth/redirect?token=${token}`);
  }
);



module.exports=router;