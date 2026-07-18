const Joi=require("joi");
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/;
const newUserschema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  name: Joi.string().alphanum().min(3).max(30),
  password: Joi.string().pattern(new RegExp(PASSWORD_REGEX)),

  repeat_password: Joi.ref("password"),

  age: Joi.number().integer().min(18),

  role: Joi.string().alphanum().min(3).max(30).required(),

  isActive:Joi.boolean().default(false),

  isVerified:Joi.boolean().default(false),
  avatar:Joi.string(),
  access_token: [Joi.string(), Joi.number()],

  // birth_year: Joi.number().integer().min(1900).max(2013),

  email: Joi.string().email({
    minDomainSegments: 2,
    tlds: { allow: ["com", "net", "org"] },
  }),
})
//   .with("username")
//   .xor("password", "access_token")
//   .with("password", "repeat_password");

// newUserschema.validate({ username: "abc", birth_year: 1994 });
// // -> { value: { username: 'abc', birth_year: 1994 } }

// newUserschema.validate({});
// -> { value: {}, error: '"username" is required' }

// Also -

// try {
//   const value = await newUserschema.validateAsync({
//     username: "abc",
//     birth_year: 1994,
//   });
// } catch (err) {}
const logInSchema = Joi.object({
      
      password: Joi.string().pattern(new RegExp(PASSWORD_REGEX)),
      role: Joi.string().alphanum().min(3).max(30).required(),

      isActive: Joi.boolean().default(false),

      isVerified: Joi.boolean().default(false),
      access_token: [Joi.string(), Joi.number()],

      // birth_year: Joi.number().integer().min(1900).max(2013),

      email: Joi.string().email({
        minDomainSegments: 2,
        tlds: { allow: ["com", "net", "org"] },
      }),
    });
module.exports = { newUserschema, logInSchema };