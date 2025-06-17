const mongoose=require('mongoose')
var fs=require("fs")
var path=require("path")
var multer=require("multer")
var PostSchema={
    userid:{
        type:String,
        required:true
    },
    twitter: {
    twitterId: { type: String},
    token: { type: String },
    tokenSecret: { type: String },
    username: { type: String },
  },
    post:{
        data:Buffer,
        contentType:String
    },
    caption:{
        type:String
    },
    scheduled_time:{
type:Date,
required:true,
    },
    status:{
        type:String,
        default:"pending"
    }
}
const PostModel=mongoose.model("posts",PostSchema)
module.exports=PostModel