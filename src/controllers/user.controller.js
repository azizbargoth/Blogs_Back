const User = require("../model/User.model.js");
const loggerEvent = require("../services/loger.services.js");
const { param } = require("../routes/auth.routes.js");
const logger = loggerEvent("user");
const bcrypt=require("bcrypt")

const userController={
    deleteUser: async (req,res) =>{
        try {
                logger.info({ event: "DeleteUser_attempt", body: req.params});
                // let data = req.body;
                let {id} = req.params
                // const finduser= await User.findById(id)
                await User.findByIdAndDelete(id);
                //res.send(user);
                res.status(204).json("the user deleted successfully!!! for user id:"+id);
                
        } catch (error) {
            logger.error(error.message);
            res.status(500).json({ message: error.message });
        }
    },
    updateUserAvatar: async (req,res) =>{
        try {
           // const id=req.params._id;
             logger.info({ event: "Update User_Avatar_attempt", body: req.params});
             if(req.file){
                var avatar=`/api/user/${req.file.filename}`
             }
           let user= await User.findByIdAndUpdate(req.user._id,{...req.body,avatar:avatar},{new:true})
           await user.save()
           res.status(201).json({message:"avatar Updated successfully.... "})
        } catch (error) {
                logger.error(error.message);
                res.status(500).json({ message: error.message });
        }
    },
    updatePassword:async (req,res) =>{
        try {
            const {oldPassword,newPassword}=req.body;
            if (!oldPassword || !newPassword) {
             return res.status(400).json({
             message: "Old password and new password are required.",
             });
            }
            const user=await User.findById(req.user._id);
           let validPassword=await bcrypt.compare(oldPassword,user.password)
            if(!validPassword){
                return res.status(403).send("invalid old password ????")
            }
            user.password=newPassword;
            await user.save();
           return res.status(201).send({message:"passord updated successfuly.."})
        } catch (error) {
            logger.error(error.message);
            res.status(500).json({ message: error.message });           
        }
    },
    resetPassword: async (req,res) =>{
        try {
            
        } catch (error) {
            logger.error(error.message);
            res.status(500).json({ message: error.message });                    
        }
    },
    getUser: async (req,res) =>{
        try {
            const id = req.user._id.toString();
            const user = await User.findById(id);
           return res.status(200).json(user)
        } catch (error) {
            logger.error(error.message);
           return res.status(500).json({ message: error.message });                    
        }
    }
}


module.exports = userController;