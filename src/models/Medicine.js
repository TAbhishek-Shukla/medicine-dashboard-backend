import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, default: "" },
  },
  { timestamps: true }
);

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    image: { public_id: String, url: String },
    description: { type: String, default: "" },
    manufacturer: { type: String },
    mfgDate: { type: Date, required: true },
    expDate: { type: Date, required: true },
    stock: { type: Number, min: 0, default: 0 },
    price: { type: Number, min: 0, required: true },
    reviews: [reviewSchema],
  },
  { timestamps: true }
);

medicineSchema.virtual("inStock").get(function () {
  return this.stock > 0;
});

export const Medicine = mongoose.model("Medicine", medicineSchema);
