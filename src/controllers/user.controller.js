import { User } from "../models/User.js";

export const listUsers = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find().select("-password").sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(),
  ]);

  res.status(200).json({
    data: users,
    meta: { total, page, pages: Math.ceil(total / limit) },
  });
};

export const toggleUserEnabled = async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(id);
  if (!user) return res.status(404).json({ error: "User not found" });
  user.isEnabled = !user.isEnabled;
  await user.save();
  res.status(200).json({ message: "User status updated", data: { id: user._id, isEnabled: user.isEnabled } });
};
