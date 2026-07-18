const {
  newUserschema,
  logInSchema,
} = require("../services/userValidator.services.js");
const loggerEvent = require("../services/loger.services.js");
const logger = loggerEvent("userMiddleware");
function newUserValidation(req, res, next) {
  try {
    let { error } = newUserschema.validate(req.body);
    if (error) {
      let errorMsg = error.details[0].message;
      logger.warn(errorMsg);
      return res.status(403).send({ message: errorMsg });
    }

    next();
  } catch (error) {
    logger.error(message);
    return res.status(500).send({
      message: error.message,
    });
  }
}
function logInValidation(req, res, next) {
  try {
    let { error } = logInSchema.validate(req.body);
    if (error) {
      let errorMsg = error.details[0].message;
      logger.warn(errorMsg);
      return res.status(403).send({ message: errorMsg });
    }

    next();
  } catch (error) {
    logger.error(message);
    return res.status(500).send({
      message: error.message,
    });
  }
}
module.exports = { newUserValidation, logInValidation };
