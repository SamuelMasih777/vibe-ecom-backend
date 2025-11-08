import dotenv from "dotenv";
import { connectDB } from "../src/config/db";
import Product from "./models/product";
import { mockProducts } from "./mockData";

dotenv.config();
const seedDatabase = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(mockProducts);
    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    process.exit();
  }
};

seedDatabase();

