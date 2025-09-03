import Product from "../models/product.js";
import CustomError from "../utils/CustomError.js";

export const createProduct = async (req, res, next) => {
  try {
    const { name, price, description } = req.body;
    if (!name || price == null) {
      return next(new CustomError("Product name and price are required", 400));
    }
    const product = await Product.create({ name, price, description });
    return res.status(201).json({
      success: true,
      message: "Product created successfully!",
      data: product,
    });
  } catch (err) {
    next(err);
  }
};

export const listProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      message: "Products fetched successfully!",
      data: products,
    });
  } catch (err) {
    next(err);
  }
};
