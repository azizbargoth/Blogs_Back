const multer = require('multer')
var path = require ("path")

const blogStorage = multer.diskStorage({

    destination: function (req,file,cb){
        
        cb(null,"uploads/blogs")
    },
    filename: function (req,file,cb){
        let ext=path.extname(file.originalname)
        cb(null,"blogs_"+Date.now().toString() +ext)
    }
})
const blogUpload = multer({
  storage: blogStorage,
  limits:{fileSize: 1024 * 1024 * 5},
  fileFilter: (req,file,cb) =>{
    
    if (
      file.mimetype == "image/png" ||
      file.mimetype == "image/jpg" ||
      file.mimetype == "image/jpeg"
    ) {
      // console.log(file)
      cb(null, true);
    } else {
      
      cb(null, false);
    }

  }
});

module.exports = blogUpload;