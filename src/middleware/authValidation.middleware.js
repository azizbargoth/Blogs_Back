const User = require("../model/User.model.js");
const loggerEvent = require("../services/loger.services.js");

const logger = loggerEvent("user");
const jwt = require("jsonwebtoken");


const authentication = async (req, res, next) =>{
  try {
    if (!req.cookies || !req.cookies.access_token) {
      return res.status(401).json({ message: "not authorized user" });
    }

    const token = req.cookies.access_token.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "not authorized user" });
    }

    const secretKey = process.env.TOKEN_KEY;
    const valid = jwt.verify(token, secretKey);

    const user = await User.findById(valid.id);
    if (!user) {
      return res.status(401).json({ message: "not authorized user" });
    }

    if (!user.tokens.includes(token)) {
      return res.status(401).json({ message: "not authorized user" });
    }

    req.user = user;
    next();
  } catch (error) {
    logger.error(error.message);
    return res.status(401).send({ message: error.message });
  }
};

const adminAuthorization = async (req, res, next) => {
  try {
    await authentication(req, res, () => {
      if (req.user?.role !== "Admin" && req.user?.role !== "Manager") {
        return res.status(403).json({ message: "not authorized user" });
      }
      next();
    });
  } catch (error) {
    logger.error(error.message);
    return res.status(401).send({ message: error.message });
  }
};

module.exports = { authentication, adminAuthorization };
