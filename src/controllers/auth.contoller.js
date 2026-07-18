const User = require("../model/User.model.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const loggerEvent=require("../services/loger.services.js");
const { param } = require("../routes/auth.routes.js");
const logger = loggerEvent("auth")
// const { updateMany } = require("../model/Blog.model.js");
// const { JWT_SECRET, JWT_EXPIRES_IN, saltRounds } = require("../config/index.js");
const userController={
    registerNew:async(req,res)=>{
        try{
            logger.info({event: "register_attempt",body:req.body})
            let data=req.body;
            const emailExists=await User.findOne({email:data.email});
            if(emailExists){
                return res.status(409).json({message:"Email already exists??"});
            }
            
            let user=await User.create(data);
                  logger.info({event: "register_success",userId: user._id,email: user.email,});

            if(user){
                res.status(201).send( ({message:"User registered successfully !!",user}));
            }
        }catch(error){
            logger.error(error.message)
            res.status(500).send({message:error.message});
        }
    },
    login:async(req,res)=>{
        try{
            let data=req.body;
            
            let {email,password}=data;
            const user=await User.findOne({email}).select("+password");
            if(!user){
                return res.status(404).send({ message: "Invalid credentials" });
            }
            const loggerBody = `"id":"${user._id}","email":"${user.email}"`;
            logger.info({ event: "login_attempt", body: loggerBody });
            const isMatch=await bcrypt.compare(password,user.password);
            if(!isMatch){
                return res.status(401).send({message:"Invalid credentials"});
            }
        let token =await jwt.sign({id:user._id},process.env.TOKEN_KEY)
        // console.log(token)
        res.cookie("access_token",`Berear ${token}`,{httpOnly:true,maxAge:1000 *60 *60 *24 *2})
        user.tokens.push(token)
        await user.save();
            return res.status(200).send("login successfully !!!");
            
        }catch(error){
            logger.error(error.message);
          return  res.status(500).send({message:error.message});
        }
    },
    logout:async(req,res)=>{
       
    },
    updateProfile:async(req,res)=>{},
    updatePassword:async(req,res)=>{},
    deleteAccount:async(req,res)=>{}
}
module.exports = userController;