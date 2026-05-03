const express = require("express");
const ProductModel = require("./models/product.model");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.get("/products", async (req, res) => {
  const products = await ProductModel.find();

  return res.status(200).json({
    success: true,
    message: "Products Fetched Successfully!",
    products,
  });
});

app.get("/products/:id", async (req, res) => {
  const id = req.params.id;

  const product = await ProductModel.findById(id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product Not Found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Product Fetched Successfully!",
    product,
  });
});

app.post("/products", async (req, res) => {
  const { title, description, price, category, stock } = req.body;
  const { amount, currency } = price || {};

  if (!title && !description && !amount && !currency && !category && !stock) {
    return res.status(400).json({
      success: false,
      message: "Fill Required Fields?",
    });
  }

  try {
    const product = await ProductModel.create({
      title,
      description,
      category,
      stock,
      price: {
        amount,
        currency,
      },
    });

    if (!product) {
      return res.status(500).json({
        success: false,
        message: "Failed to Create Product",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Product Created Successfully!",
      product,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Failed to Create Product",
    });
  }
});

app.patch("/products/:id", async (req, res) => {
  const { title, description, price, category, stock } = req.body;
  const { amount, currency } = price || {};
  const id = req.params.id;

  const productExists = await ProductModel.findById(id);

  if (!productExists) {
    return res.status(404).json({
      success: false,
      message: "Product Not Found",
    });
  }

  const updatedData = {
    title: title || productExists.title,
    description: description || productExists.description,
    category: category || productExists.category,
    stock: stock !== undefined ? stock : productExists.stock,
    price: {
      amount: amount !== undefined ? amount : productExists.price.amount,
      currency: currency || productExists.price.currency,
    },
  };

  try {
    const product = await ProductModel.findByIdAndUpdate(
      id,
      { $set: updatedData },
      { new: true },
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product Updated Successfully!",
      product,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Failed to Update Product",
    });
  }
});

app.delete("/products/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const productExists = await ProductModel.findById(id);

    if (!productExists) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }

    await ProductModel.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Product Deleted Successfully!",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Failed to Delete Product",
    });
  }
});

app.delete("/products", async (req, res) => {
  try {
    await ProductModel.deleteMany();

    return res.status(200).json({
      success: true,
      message: "All Products Deleted Successfully!",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Failed to Delete Products",
    });
  }
});

module.exports = app;
