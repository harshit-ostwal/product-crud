const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    category: {
      type: String,
      enum: ["MEN", "WOMEN", "KIDS"],
      required: true,
      default: "MEN",
    },
    price: {
      amount: {
        type: Number,
        required: true,
        default: 0,
      },
      currency: {
        type: String,
        required: true,
        enum: ["INR", "USD"],
        default: "INR",
      },
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { timestamps: true },
);

const ProductModel =
  mongoose.models.Product || mongoose.model("Product", productSchema);

module.exports = ProductModel;
