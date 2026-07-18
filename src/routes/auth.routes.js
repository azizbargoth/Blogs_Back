const express = require('express');
const router = express.Router();
const {newUserValidation,logInValidation}=require("../middleware/userValidation.middleware")
const userController = require("../controllers/auth.contoller");
router.post("/login",logInValidation, userController.login);
router.post("/register",newUserValidation, userController.registerNew);

module.exports = router;