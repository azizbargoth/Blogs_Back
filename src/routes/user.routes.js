const express = require('express');
const router = express.Router();
const userController=require('../controllers/user.controller')
const auth =require("../middleware/authValidation.middleware")
// router.route("/:id").delete(userController.deleteUser);
router.delete("/:id",auth.adminAuthorization, userController.deleteUser);

module.exports=router