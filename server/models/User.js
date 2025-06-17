const mongoose=require("mongoose")
const {isEmail}=require("validator")
const bcrypt=require("bcrypt")

const UserSchema = mongoose.Schema({
      twitter: {
    twitterId: { type: String, unique: true, sparse: true },
    token: { type: String },
    tokenSecret: { type: String },
    username: { type: String },
  },
});

/*UserSchema.pre("save",async function(next){
     if (this.password && this.isModified("password")) {
    const salt = await bcrypt.genSalt();
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});*/
/*UserSchema.statics.login=async function(email,password){
    const user=await this.findOne({email:email})
    if(user){
        const auth=await bcrypt.compare(password,user.password)
        if(auth){
            return user;
        }
        else throw Error("Incorrect password")
    }
    else throw Error("User does not exist")
}*/

module.exports=mongoose.model("user",UserSchema);