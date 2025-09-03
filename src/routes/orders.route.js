import express from "express";
import {
  cancelRefund,
  getOrder,
  initiateRefund,
  placeOrder,
  requestRefund,
} from "../controllers/orders.controller.js";

const router = express.Router();

router.post("/", placeOrder);
router.get("/:orderId", getOrder);
router.get("/:orderId/refund", requestRefund);
router.get("/:orderId/refund/cancel", cancelRefund);
router.get("/:orderId/refund/initiate", initiateRefund);

export default router;
