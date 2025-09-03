import mongoose from "mongoose";
import { ordersEnums as STATUS } from "../constants/status.js";

const orderSchema = new mongoose.Schema(
  {
    products: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    ],
    status: {
      type: String,
      enum: Object.values(STATUS),
      default: STATUS.ORDER_PLACED,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
