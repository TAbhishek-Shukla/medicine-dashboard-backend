import { Order } from "../models/Order.js";
import { Medicine } from "../models/Medicine.js";

export const createOrder = async (req, res) => {
  try {
    const { user, medicines } = req.body;
    console.log(req.body);
    
    const userId = req.user._id;
    const now = new Date();
    const booking_date = now.toISOString().slice(0, 10);
    const booking_time = now.toTimeString().slice(0, 5);
    let totalAmount = 0;
    const enrichedMedicines = [];
    for (const item of medicines) {
     const med = await Medicine.findOne({ name: item.medicine });
      if (!med) return res.status(404).json({ error: "Medicine not found" });
      const lineTotal = med.price * item.quantity;
      totalAmount += lineTotal;
      enrichedMedicines.push({
        medicine: med._id,
        name: med.name,
        quantity: item.quantity,
        price: med.price,
      });
    }
    await Order.create({
      booking_date,
      booking_time,
      user: userId,
      userDetails:user,
      medicines: enrichedMedicines,
      totalAmount,
      status: "Pending",
      orderDate: now,
      adminUpdate: "Awaiting confirmation",
    });
    res.status(201).json({ message: "Order placed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listOrders = async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;
  const skip = (page - 1) * limit;
  const filter = status ? { status } : {};

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .populate("user", "name email")
      .populate("medicines.medicine", "name price")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Order.countDocuments(filter),
  ]);

  res.status(200).json({
    data: orders,
    meta: { total, page, pages: Math.ceil(total / limit) },
  });
};

export const getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name email")
    .populate("items.medicine", "name price");
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.status(200).json({ data: order });
};

export const updateOrderStatus = async (req, res) => {
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.status(200).json({ message: "Order status updated", data: order });
};
