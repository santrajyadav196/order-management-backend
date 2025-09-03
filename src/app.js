import express from "express";
import morgan from "morgan";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import CustomError from "./utils/CustomError.js";
import productRoutes from "./routes/products.route.js";
import orderRoutes from "./routes/orders.route.js";

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Order management system is working fine",
  });
});

// Routes
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);

// wildcard routes handler
app.all("*wildcard", (req, res, next) => {
  const message =
    process.env.MODE === "development"
      ? `URL not found: ${req.originalUrl}`
      : "Something went wrong";
  next(new CustomError(message, 404));
});

// Global error handler (last middleware)
app.use(globalErrorHandler);

export default app;
