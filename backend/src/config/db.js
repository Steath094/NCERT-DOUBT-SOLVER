const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoConnection = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected on host: ", mongoConnection.connection.host);
  } catch (error) {
    console.error("MongoDB connection failed", error);
    throw error;
  }
};

module.exports = connectDB;
