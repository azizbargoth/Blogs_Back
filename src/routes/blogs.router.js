const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blog.controller");
const blogUploads = require("../middleware/blog.middleware");
const auth=require("../middleware/authValidation.middleware") 

router
  .route("/")
  .post(
    auth.authentication,
    blogUploads.array("image", 10),
    blogController.addNewBlog
  )
  .get(
    auth.authentication,
    blogController.getBlogs
  );
  router
  .route("/:id")
  .patch(
    auth.authentication,
    blogUploads.array("image", 10), // only if image can be updated
    blogController.updateBlog
  )
  .delete(
    auth.authentication,
    blogController.deleteBlog
  );
router
  .route("/:id")
  .patch(
    auth.authentication,
    blogUploads.array("image", 10), // only if image can be updated
    blogController.updateBlog,
  )
  .delete(auth.authentication, blogController.deleteBlog);

module.exports = router;
