import Product from "../models/product.js";
import Order from "../models/order.js";
import CustomError from "../utils/CustomError.js";
import { ordersEnums as STATUS } from "../constants/status.js";
import { diffDays, addDays, formatYYYYMMDD } from "../utils/dates.js";

const DELIVERY_DAYS = parseInt(process.env.DELIVERY_DAYS || "5", 10);

export const placeOrder = async (req, res, next) => {
  try {
    const { products } = req.body;
    if (!Array.isArray(products) || products.length === 0) {
      return next(new CustomError("Product Ids is required", 400));
    }

    const isAllProductsExists = await Product.find({ _id: { $in: products } });

    if (isAllProductsExists.length !== products.length) {
      return next(new CustomError("One or more productIds are invalid", 400));
    }

    const order = await Order.create({ products, status: STATUS.ORDER_PLACED });

    const deliveryDate = addDays(order.createdAt, DELIVERY_DAYS);
    const remaining = diffDays(new Date(), deliveryDate);

    const message =
      remaining > 0
        ? `Order will be delivered in ${remaining} days`
        : remaining === 0
        ? "Order will be delivered today"
        : `Delivered on ${formatYYYYMMDD(deliveryDate)}`;

    return res.status(201).json({
      orderId: order._id,
      status: order.status,
      message,
    });
  } catch (err) {
    next(err);
  }
};

export const getOrder = async (req, res, next) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId).populate("products");

    if (!order) {
      return next(new CustomError("Order not found", 400));
    }

    // Refund states take precedence
    let status, message;

    if (order.status === STATUS.REFUND_REQUESTED) {
      status = STATUS.REFUND_REQUESTED;
      message = "Refund request has been submitted";
    } else if (order.status === STATUS.REFUND_CANCELLED) {
      status = STATUS.REFUND_CANCELLED;
      message = "Refund request has been cancelled";
    } else if (order.status === STATUS.REFUND_INITIATED) {
      status = STATUS.REFUND_INITIATED;
      message = "Refund has been initiated";
    } else {
      // Delivery status
      const deliveryDate = addDays(order.createdAt, DELIVERY_DAYS);
      const remaining = diffDays(new Date(), deliveryDate);

      if (remaining > 0) {
        status = STATUS.ORDER_PLACED;
        message = `Order will be delivered in ${remaining} days`;
      } else if (remaining === 0) {
        status = STATUS.OUT_FOR_DELIVERY;
        message = "Order will be delivered today";
      } else {
        status = STATUS.DELIVERED;
        message = `Delivered on ${formatYYYYMMDD(deliveryDate)}`;
      }
    }

    return res.status(200).json({
      orderId: order._id,
      status,
      message,
      products: order.products.map((p) => ({
        id: p._id,
        name: p.name,
        price: p.price,
      })),
      createdAt: order.createdAt,
    });
  } catch (err) {
    next(err);
  }
};

export const requestRefund = async (req, res, next) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOneAndUpdate(
      { _id: orderId },
      { $set: { status: STATUS.REFUND_REQUESTED } },
      { new: true }
    );

    if (!order) {
      return next(new CustomError("Order not found", 404));
    }
    return res.status(200).json({
      orderId: order._id,
      status: order.status,
      message: "Refund request has been submitted",
    });
  } catch (err) {
    next(err);
  }
};

export const cancelRefund = async (req, res, next) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOneAndUpdate(
      { _id: orderId },
      { $set: { status: STATUS.REFUND_CANCELLED } },
      { new: true }
    );

    if (!order) {
      return next(new CustomError("Order not found", 404));
    }
    return res.status(200).json({
      orderId: order._id,
      status: order.status,
      message: "Refund request has been cancelled",
    });
  } catch (err) {
    next(err);
  }
};

export const initiateRefund = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findOneAndUpdate(
      { _id: orderId },
      { $set: { status: STATUS.REFUND_INITIATED } },
      { new: true }
    );

    if (!order) {
      return next(new CustomError("Order not found", 404));
    }
    return res.status(200).json({
      orderId: order._id,
      status: order.status,
      message: "Refund has been initiated",
    });
  } catch (err) {
    next(err);
  }
};
