import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`MongoDB Connected on ${process.env.MODE}`);
  } catch (error) {
    console.log("Error in connecting mongoDB Database");
    process.exit(1);
  }
};

export default connectDB;
