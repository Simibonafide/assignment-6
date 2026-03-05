import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return next(new Error("Authorization header missing"));
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return next(new Error("Token missing"));
  }

  try {
    
    const SECRET = process.env.JWT_SECRET;
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;

    next();
  } catch (error) {
    next(new Error("Invalid Token"));
  }
};

export default authMiddleware;
