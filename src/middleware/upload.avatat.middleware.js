const multer = require("multer");
var path = require("path");
const fs = require("fs");

const deleteUploadedFiles = (files = []) => {
  files.forEach((file) => {
    if (file.path && fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }
  });
};

const avatarStorage = multer.diskStorage({

    destination: function (req,files,cb){
        
        cb(null,"uploads/avatar")
    },
    filename: function (req,files,cb){
        let ext=path.extname(files.originalname)
        cb(null,"blogs_"+Date.now().toString() +ext)
    }
});

const avatarUpload = multer({
  storage: avatarStorage,
  limits: { fileSize: 1024 * 1024 * 5 },
  fileFilter: (req, file, cb) => {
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
  },
});

const avatarUpdate = multer({
  storage: avatarStorage,
  limits: { fileSize: 1024 * 1024 * 5 },
  fileFilter: (req, file, cb) => {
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
  },
});

module.exports={
    avatarUpdate,avatarUpload
}