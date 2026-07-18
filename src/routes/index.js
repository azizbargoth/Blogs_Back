const express=require('express');
const router=express.Router();
const authRoutes=require('./auth.routes');
const userRoutes=require('./user.routes');
const blogRouter=require('./blogs.router')

router.use('/auth',authRoutes);
router.use('/users',userRoutes);
router.use('/blogs',blogRouter);

module.exports=router;