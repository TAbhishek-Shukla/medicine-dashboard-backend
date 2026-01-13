import { Medicine } from "../models/Medicine.js";
import cloudinary from "../config/cloudinary.js";

export const createMedicine = async (req, res) => {
  try {
    const payload = { ...req.body };

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, { folder: "medicines" });
      payload.image = { public_id: result.public_id, url: result.secure_url };
    }

    const med = await Medicine.create(payload);
    res.status(201).json({ data: med });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listMedicines = async (req, res) => {
  const { page = 1, limit = 10, q } = req.query;
  const skip = (page - 1) * limit;
  const filter = q ? { name: { $regex: q, $options: "i" } } : {};
  const [items, total] = await Promise.all([
    Medicine.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Medicine.countDocuments(filter),
  ]);
  res.status(200).json({ data: items, meta: { total, page, pages: Math.ceil(total / limit) } });
};

export const getMedicine = async (req, res) => {
  const med = await Medicine.findById(req.params.id);
  if (!med) return res.status(404).json({ error: "Medicine not found" });
  res.status(200).json({ data: med });
};

export const updateMedicine = async (req, res) => {
  try {
    const payload = { ...req.body };

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, { folder: "medicines" });
      payload.image = { public_id: result.public_id, url: result.secure_url };
    }

    const med = await Medicine.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!med) return res.status(404).json({ error: "Medicine not found" });
    res.status(200).json({ data: med });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteMedicine = async (req, res) => {
  const med = await Medicine.findByIdAndDelete(req.params.id);
  if (!med) return res.status(404).json({ error: "Medicine not found" });
  res.status(204).send();
};
