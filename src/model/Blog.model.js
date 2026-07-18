const { required, types } = require("joi");
const mongoose =require("mongoose");
const { isMobilePhoneLocales } = require("validator");
const Schema=mongoose.Schema;

const blogSchema = new Schema(
  {
    category: {
      type: String,
      required: [true, "the blog category is required"],
      minlength: [1, "the blog category must be at least 1 characters"],
      maxlength: [100, "the blog category cannot exceed 100 characters"],
      trim: true,
    },
    title: {
      type: String,
      required: [true, "the blog title is required"],
      minlength: [3, "the blog title must be at least 3 characters"],
      maxlength: [100, "the blog title cannot exceed 100 characters"],
      trim: true,
    },
    content: {
      type: String,
      required: [true, "the blog content is required"],
      minlength: [10, "the blog content must be at least 10 characters"],
      trim: true,
    },
    image: [
      {
        type: String,
        required: [false, "the blog image is required"],
        trim: true,
      },
    ],
    owner: {
      type: Schema.Types.ObjectId,
      ref: "users",
    },
  },
  {
    timestamps: true,
  },
);

const Blog=mongoose.model("Blogs",blogSchema);
module.exports=Blog;