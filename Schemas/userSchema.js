const mongoose=require('mongoose')
let userSchema= mongoose.Schema({
    name:{
    type:String,
    required:[true,"Name is Mandatory"],
    minlength:[2,"Atleast 2 characters must be there"]
    },
   email:{
    type:String,
    unique:[true,"Email is Required"]
   },
   password:{
    type:String,
    required:[true,"Password is Required"],
    minlength:[8,"Min 8 characters are required"]
   },
   location:{
    type:String,
    required:[true,"Please enter your current location"],
   },
   phone:{
     type:String,
    required:[true,"Please enter your phone number"],
   },
   isActive: {
        type: Boolean,
        default: true
    } ,
   role:{
    type:String,
    required:[true,"Role Field is Mandatory"],
    enum:["user","buyer"]
   }

},{timestamps:true})
let userModel=mongoose.model("users",userSchema);
module.exports=userModel;