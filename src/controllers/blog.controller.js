const { timeStamp } = require('console');
const Blog = require('../model/Blog.model') ;
const loggerEvent = require("../services/loger.services.js");
// const { param } = require("../routes/auth.routes.js");
const logger = loggerEvent("blogs");
const fs=require("fs")
const path=require("path")

const blogController ={
    addNewBlog: async (req,res) => {
        try {
            // console.log(req.files)
            let newBlog = new Blog({...req.body,owner:req.user._id})
            if (req.files && req.files.length > 0) {
                newBlog.image = req.files.map((file) => {
                return `/api/blogs/${file.filename}`;
                });
            }else{
                newBlog.image=[];
            }
            
            await newBlog.save();
            res.status(201).send("blog add successfully !!!")
           
        } catch (error) {
            logger.error(error.message);
            res.status(500).send({ message: error.message });
        }

    },
    getBlogs: async (req,res) => {
        try {
            const blogs = await Blog.find({ owner : req.user._id});
            if(blogs.length>0){
              res.status(200).send(blogs);
            }else{
                res.status(202).send("this user haven't created any blog????")
            }
        } catch (error) {
            logger.error(error.message);
            res.status(500).send({ message: error.message });
        }
    },
    updateBlog: async (req,res) =>{
        try {
            const blogId = req.params.id;
            const blog = await Blog.findById(blogId);
            console.log(req.body.title);
              const allowedUpdates = {
                title: req.body.title,
                content: req.body.content,
                image: req.body.image,
                category: req.body.category,
              };

              
              if (!blog){
                return res.status(404).send({message:"Blog not found..."})
              }
            blog.title = req.body.title ?? blog.title;
            blog.content = req.body.content ?? blog.content;
            blog.category = req.body.category ?? blog.category;
            blog.image = req.body.image ?? blog.image;
              console.log("title+" + req.body.title);

            // if (req.files && req.files.length > 0) {
            //     console.log(req.files);
            //      let deletedPaths=req.files.map((ele) =>{return `/api/blogs/${ele.filename}`;});
            //     fs.unlinkSync(deletedPath)
            //   let imagesPaths = req.files.map((file) => {
            //     return `/api/blogs/${file.filename}`;
            //   });
            
            if (req.files && req.files.length > 0) {
            if (blog.image && blog.image.length > 0) {
                blog.image.forEach((imagePath) => {
                const fileName = path.basename(imagePath);
                const fullPath = path.join(__dirname, "../uploads/blogs", fileName);

                if (fs.existsSync(fullPath)) {
                    console.log(fullPath);
                    fs.unlinkSync(fullPath);
                }
                });
            }else{
                blog.image=[];
            }
             
            //   let blog = await Blog.findByIdAndUpdate(req.body._id, {...req.body,image:imagesPaths}, {
            //     new: true,
            //   });
            }
            if(blog){
              res.status(200).send(blog);
            }
            await blog.save()
            return res.status(201).send({message:"bloge Update successfully...",blog})
        } catch (error) {
            logger.error(error.message);
            res.status(500).send({ message: error.message }); 
        }
    },
    deleteBlog:async(req,res) =>{
        try {
            
            const blogId = req.params.id;
            await Blog.findByIdAndDelete(blogId)
            return res.status(201).send({message:"blog deleted successfuly..."},timeStamp)
        } catch (error) {
            logger.error(error.message);
            res.status(500).send({ message: error.message }); 
        }
    },
    viewAllBlogs:async (req,res) =>{
        try {
            logger.info(req.user?.username);
            const blogs = await Blog.find({}).populate("owner");
            // const blogsCount = await Blog.find({}).count();
            if (blogs.length > 0) {
              res.status(200).json( {"count":Object.keys(blogs).length,blogs});
            } else {
              res.status(202).send("this user haven't created any blog????");
            }
        } catch (error) {
             logger.error(error.message);
             res.status(500).send({ message: error.message }); 
        }
        
        
    }
}

module.exports = blogController;