import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const generateAccessToken = (user) => {
  const payload = {
    id: user.id,
    name: user.name,
    role: user.role,
  };
  return jwt.sign(payload, process.env.JWT_KEY, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

export { generateAccessToken };
