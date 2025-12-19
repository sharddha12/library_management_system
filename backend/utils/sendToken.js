// utils/sendToken.js
import jwt from "jsonwebtoken";

/**
 * sendToken - generate jwt, set cookie and send response
 * @param {Object} user - mongoose user doc
 * @param {Number|String} statusCode - HTTP status code
 * @param {Object} res - express response
 */
export const sendToken = (user, statusCode, res) => {
  const payload = {
    id: user._id,
  };

  // token expires based on env (e.g., "7d")
  const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });

  // cookie expire in days -> convert to milliseconds
  const cookieExpireDays = Number(process.env.COOKIE_EXPIRE) || 7;
  const expireDate = new Date(Date.now() + cookieExpireDays * 24 * 60 * 60 * 1000);

  // set cookie options
  const cookieOptions = {
    expires: expireDate,
    httpOnly: true,
    // secure: true, // enable in production (HTTPS)
    // sameSite: "strict" // optional
  };

  res.status(statusCode).cookie("token", token, cookieOptions).json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      isVerified: user.isVerified,
    },
  });
};
