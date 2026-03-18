import jwt from "jsonwebtoken";

const generateAccessToken = (user) => {
  const ACCESS_TOKEN_EXPIRY = "10m";
  const SECRET = process.env.JWT_SECRET;
  return jwt.sign(user, SECRET, { expiresIn: ACCESS_TOKEN_EXPIRY });
};

export { generateAccessToken };
