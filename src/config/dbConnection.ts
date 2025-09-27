import mongoose from "mongoose";

const connectToDatabase = async () => {
  try {
    let url = process.env.MONGO_DB_URL as string;
    await mongoose.connect(url);
    console.log("Connected to MongoDB!");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

export default connectToDatabase;
