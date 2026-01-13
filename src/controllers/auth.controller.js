import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import cloudinary from "../config/cloudinary.js";

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

//users registeration and login
export const register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    let profileImage = null;
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "users",
      });
      profileImage = { public_id: result.public_id, url: result.secure_url };
    }
    const user = await User.create({
      name,
      email,
      phone,
      password,
      profileImage,
    });
    const token = signToken(user);
    res
      .status(201)
      .json({
        token,
        user: {message: "User registered successfully", id: user._id, name: user.name, email: user.email },
      });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
// Login
export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const ok = await user.comparePassword(password);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  const token = signToken(user);
  res.json({
    token,
    user: { id: user._id, name: user.name, email: user.email },
  });
};
export const adminLogin = async (req, res) => {

  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || user.role !== "admin")
    return res.status(401).json({ error: "Unauthorized" });

  const ok = await user.comparePassword(password);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const token = signToken(user);
  res.status(200).json({
    token,
    admin: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};
