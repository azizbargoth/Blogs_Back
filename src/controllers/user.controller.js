const User = require("../model/User.model.js");
const loggerEvent = require("../services/loger.services.js");
const { param } = require("../routes/auth.routes.js");
const logger = loggerEvent("user");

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
                res.status(500).send({ message: error.message });
        }

    }
}


module.exports = userController;