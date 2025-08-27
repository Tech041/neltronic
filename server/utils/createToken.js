import jwt from "jsonwebtoken";
const createToken = (userId) => {
  jwt.sign({ userId }, process.env.JWT_SECRET);
};
export default createToken;
