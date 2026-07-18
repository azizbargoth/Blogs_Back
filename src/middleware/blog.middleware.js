const { NewBlogSchema, UpdateBlogSchema }=require("../services/blog.validation.services")
const multer = require('multer')
var path = require ("path")
const fs=require("fs")
const mongoose = require("mongoose");

const deleteUploadedFiles = (files = []) => {
  files.forEach((file) => {
    if (file.path && fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }
  });
};

const validateMongoId = (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).send({ message: "Invalid blog id" });
  }

  next();
};

const blogStorage = multer.diskStorage({

    destination: function (req,files,cb){
        
        cb(null,"uploads/blogs")
    },
    filename: function (req,files,cb){
        let ext=path.extname(files.originalname)
        cb(null,"blogs_"+Date.now().toString() +ext)
    }
});

const validateNewBlog = (req, res, next) => {
  const { error, value } = NewBlogSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    deleteUploadedFiles(req.files);
    
    return res.status(400).send({
      message: "Validation error",
      errors: error.details.map((err) => err.message),
    });
  }

  req.body = value;
  next();
};

const validateUpdateBlog = (req, res, next) => {
  const { error, value } = UpdateBlogSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    deleteUploadedFiles(req.files);

    return res.status(400).send({
      message: "Validation error",
      errors: error.details.map((err) => err.message),
    });
  }

  req.body = value;
  next();
};

const blogUpload = multer({
  
  storage: blogStorage,
  limits:{fileSize: 1024 * 1024 * 5},
  fileFilter: (req,files,cb) =>{
    if (
      files.mimetype == "image/png" ||
      files.mimetype == "image/jpg" ||
      files.mimetype == "image/jpeg"
    ) {
      // console.log(file)
      cb(null, true);
    } else {
      
      cb(null, false);
    }

  }
});

const blogUpdate = multer({
  storage: blogStorage,
  limits: { fileSize: 1024 * 1024 * 5 },
  fileFilter: (req, files, cb) => {
    if (
      files.mimetype == "image/png" ||
      files.mimetype == "image/jpg" ||
      files.mimetype == "image/jpeg"
    ) {
      // console.log(file)
      cb(null, true);
    } else {
      cb(null, false);
    }
  },
});


module.exports = {
  blogUpload,
  blogUpdate,
  validateMongoId,
  validateNewBlog,
  validateUpdateBlog,
};