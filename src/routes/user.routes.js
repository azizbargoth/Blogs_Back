const express = require('express');
const router = express.Router();
const userController=require('../controllers/user.controller')
const auth =require("../middleware/authValidation.middleware")
const avatar=require("../middleware/upload.avatat.middleware")


router.delete("/:id",auth.adminAuthorization, userController.deleteUser);

router.use(auth.authentication);
router.route("/")
.get(userController.getUser)
.post(avatar.avatarUpdate.single("avatar"),userController.updateUserAvatar)
// .patch()
router.post("/updatepassword",userController.updatePassword);
module.exports=router