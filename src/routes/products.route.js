import express from "express";
import {
  createProduct,
  listProducts,
} from "../controllers/products.controller.js";

const router = express.Router();

router.post("/", createProduct);
router.get("/", listProducts);

export default router;
