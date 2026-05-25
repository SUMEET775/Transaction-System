const jwt = require("jsonwebtoken");

const userModel = require("../models/user.model");

const tokenBlackListModel = require("../models/blacklist.model");

async function authMiddleware(req, res, next) {
  const token = req.cookies.token || req.headers.authrization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized access,token is missing",
    });
  }

  const isBlackListed = await tokenBlackListModel.findOne({ token });

  if (isBlackListed) {
    return res.status(401).json({
      message: "unauthrized access,token is blacklisted",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.userId);

    req.user = user;
    return next();
  } catch (error) {
    return res.status(401).json({
      message: "unauthrized access ,token is invalid",
    });
  }
}

async function authSystemUserMiddleware(req, res, next) {
  const token = req.cookies.token || req.headers.authrization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized access,token is missing",
    });
  }

  const isBlackListed = await tokenBlackListModel.findOne({ token });

  if (isBlackListed) {
    return res.status(401).json({
      message: "unauthrized access,token is blacklisted",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.userId).select("+systemUser");

    if (!user) {
      return res.status(403).json({
        message: "forbidden access ,not a system user",
      });
    }
    req.user = user;
    return next();
  } catch (error) {
    return res.status(401).json({
      message: "Unauthrized access, token is invalid",
    });
  }
}

module.exports = {
  authMiddleware,
  authSystemUserMiddleware,
};
