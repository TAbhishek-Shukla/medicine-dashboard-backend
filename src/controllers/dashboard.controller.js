import { User } from "../models/User.js";
import { Medicine } from "../models/Medicine.js";
import { Order } from "../models/Order.js";

export const getDashboardStats = async (req, res) => {
  const [totalUsers, totalMedicines, totalOrders, lowStock] = await Promise.all([
    User.countDocuments(),
    Medicine.countDocuments(),
    Order.countDocuments(),
    Medicine.find({ stock: { $lte: 10 } }).select("name stock").sort({ stock: 1 }).limit(20),
  ]);

  res.status(200).json({
    totalUsers,
    totalMedicines,
    totalOrders,
    lowStockMedicines: lowStock,
  });
};
