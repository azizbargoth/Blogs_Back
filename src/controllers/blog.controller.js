const Blog = require('../model/Blog.model') ;
const loggerEvent = require("../services/loger.services.js");
// const { param } = require("../routes/auth.routes.js");
const logger = loggerEvent("blogs");

const blogController ={
    addNewBlog: async (req,res) => {
        try {
            // console.log(req.files)
            let newBlog = new Blog({...req.body,owner:req.user._id})
            if (req.files && req.files.length > 0) {
                newBlog.image = req.files.map((file) => {
                return `/api/blogs/${file.filename}`;
                });
            }

                 console.log(newBlog.image);
                // console.log(req.files[1].filename);
                 console.log(`/api/blogs/${req.files.filename}`)
                // newBlog.owner = req.user._id
            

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
            let blog=await Blog.findByIdAndUpdate(req.body._id,req.body)
            await blog.save()
        } catch (error) {
            logger.error(error.message);
            res.status(500).send({ message: error.message }); 
        }
    },
    deleteBlog:async(req,res) =>{
        try {
            
        } catch (error) {
            logger.error(error.message);
            res.status(500).send({ message: error.message }); 
        }
    }
}

module.exports = blogController;