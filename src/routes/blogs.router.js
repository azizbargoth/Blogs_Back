const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blog.controller");
const {blogUpload,validateNewBlog,validateMongoId,validateUpdateBlog} = require("../middleware/blog.middleware");
const auth=require("../middleware/authValidation.middleware") 
router.use(auth.authentication);
router
  .route("/")
  .post(
    
    blogUpload.array("image", 10),
    blogController.addNewBlog,
  )
  .get( blogController.getBlogs);
  router
  .route("/:id")
  .patch(
     validateMongoId,
     blogUpload.array("image", 10), // only if image can be updated
    blogController.updateBlog ,   
  )
  .delete( 
    validateMongoId,
    validateNewBlog,
    blogController.deleteBlog
  );
router.route("/getAllBlogs").get(auth.adminAuthorization,blogController.viewAllBlogs)
module.exports = router;
