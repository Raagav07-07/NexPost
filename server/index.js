const cors = require('cors');
const express=require('express')
const cookieParser = require("cookie-parser")
const session =require('express-session');
const cron=require("node-cron")
const Post=require("./models/Post.js")
const passport = require('passport');
const ProcessTweet=require("./controllers/Tweet.js")
require('./config/passport');
const app=express()
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(passport.initialize());

app.use(session({
  secret: 'some random secret',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } 
}));


app.use(passport.session());  
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:false}));
const mongoose=require("mongoose")
const AuthRoutes=require("./routes/authRoutes")
const url="mongodb+srv://raagavendranselvaraj:qnf4DnT4x0NOGWxi@db1.nmt8lkj.mongodb.net/?retryWrites=true&w=majority&appName=Db1"
app.use('',AuthRoutes);
mongoose.connect(url, {useNewUrlParser: true,
  useUnifiedTopology: true})
.then(()=>{
    console.log("Connected"); app.listen(8000,()=>{
    
});
})
.catch((err)=>console.log(err));
cron.schedule("*/10 * * * * *",async ()=>{
  try{
const pendingUsers=await Post.find({
  status:"pending",
  scheduled_time:{$lt:new Date()},
});
for(const tweet of pendingUsers){
    const updated=await Post.findOneAndUpdate({_id:tweet._id,status:"pending"},
      {$set:{status:"processing"}}
    );
    if(updated){
      ProcessTweet(updated)
    }
}
}
  catch(err){
       console.error('Cron job error:',err);
  }
});









