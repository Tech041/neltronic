import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import createToken from "../utils/createToken.js";

// User registration

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword, phone, address } = req.body;
    console.log("req.body", req.body);
    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword ||
      !phone ||
      !address
    ) {
      return res.json({ success: false, message: "Missing credentials" });
    }
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.json({ message: "This email has been used by another user" });
    }
    if (password.length < 6) {
      return res.json({ message: "Password should be atleast 6 characters" });
    }
    if (password !== confirmPassword) {
      return res.json({ message: "Passwords don't match" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
    });
    const token = createToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "none",
      secure: true,
      maxAge: 24 * 60 * 60 * 1000,
    });
    return res.status(200).json({
      success: true,
      message: "Registration successful",
      token,
      userData: {
        id: user._id,
        name,
        email,
        phone,
        address,
      },
    });
  } catch (error) {
    console.log("Error registering user", error);
  }
};

// Login user
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({ success: false, message: "Missing credentials" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ message: "User does not exist" });
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.json({ message: "Incorrect Password" });
    }
    const token = createToken(user._id);
    res.cookie("token", token, {
      httpOny: true,
      sameSite: "none",
      secure: true,
      maxAge: 24 * 60 * 60 * 1000,
    });
    return res.json({ success: true, message: "Login succesful", user });
  } catch (error) {
    console.log("Erro Logging in", error);
  }
};
