const express=require('express');
const bcrypt=require('bcrypt');
const mongoose=require('mongoose');
const jwt=require('jsonwebtoken');
const userModel=require('./Schemas/userSchema');
const productModel = require('./productSchema');
//Creating a server
const app=express();
app.use(express.json())
app.post("/register",(req,res)=>{
    let userData=req.body;  //1.ask the user data
    try{
    bcrypt.hash(userData.password,10,async(err,phass)=>{ //convert it to hash password
        if(phass){
            userData.password=phass;    //store the hashed pass
            let data=await userModel.create(userData)   //create the data
            res.status(201).send({"message":"User Registered successfully"})

        }

    })
}
catch(err){
    console.log(err);
}
})

app.post("/login",async(req,res)=>{
    let userData=req.body;
    try{
        let data = await userModel.findOne({email:userData.email})
        if(!data){
            res.send({"message":"User not found"})
        }
        else{
            bcrypt.compare(userData.password,data.password,(err,success)=>{
                if(success){
                    jwt.sign(userData.email,"AjithShalini@1",(err,token)=>{
                        if(token){
                            res.send({"message":"User Logged in successfully",
                                "Token":{token}
                            })
                        }
                      else{
                        res.send({"message":"Token Not Generated"})
                      }
                    })
                }
                else{
                       res.send({"message":"Incorrect Password"})
                }
            })
        }
    }
    catch(err){
        console.log(err)
    }
})

app.get("/products",async(req,res)=>{
    try{
    let data=await productModel.find()
    res.send(data)
    }
    catch(err){
        console.log(err)
    }
})

//connecting to mongoDB
mongoose.connect("mongodb://localhost:27017/Farmbridge")
.then(()=>{
    console.log("Data is connected to Mongodb")
})
app.listen(4000,()=>{
    console.log("Server is running on the port 4000")
})