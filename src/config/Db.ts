import mongoose from "mongoose";

export const ConnectionTODB = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;

    if (!MONGODB_URI) {
      throw new Error("MONGODB_URI is missing");
    }

    if (mongoose.connection.readyState === 1) {
      return;
    }

    await mongoose.connect(MONGODB_URI);

    console.log("Db is connected");
  } catch (error) {
    console.error("Db is not connected:", error);
    throw error;
  }
};