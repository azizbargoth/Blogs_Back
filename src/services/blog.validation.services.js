const Joi = require("joi");

const NewBlogSchema = Joi.object({
  // category:Joi.string().alphanum().min(2).max(30).required(),
  // title:Joi.string().alphanum().min(2).max(30).required(),
  // content:Joi.string().alphanum().min(2).max(30),
  // image:Joi.array().max(10),
  // owner:Joi.string(),
});

const UpdateBlogSchema = Joi.object({
  // category: Joi.string().min(2).max(30).required(),
  // title: Joi.string().min(2).max(300).required(),
  // content: Joi.string().min(2).max(300),
  // image: Joi.array().min(0).max(10),
  // owner: Joi.string(),
});

module.exports={NewBlogSchema,UpdateBlogSchema}
