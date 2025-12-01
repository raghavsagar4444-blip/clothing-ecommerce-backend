import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

const products = [
  {
    name: "Men's T-Shirt",
    description: "Comfortable cotton T-shirt",
    price: 499,
    image: "https://picsum.photos/300?random=1",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 20
  },
  {
    name: "Women's Hoodie",
    description: "Warm and stylish hoodie",
    price: 899,
    image: "https://picsum.photos/300?random=2",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 15
  },
  {
    name: "Men's Jeans",
    description: "Slim fit denim jeans",
    price: 1299,
    image: "httpsum.photos/300?random=3",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 10
  },
  {
    name: "Women's Dress",
    description: "Elegant evening dress",
    price: 1599,
    image: "https://picsum.photos/300?random=4",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 12
  },
  {
    name: "Men's Jacket",
    description: "Winter waterproof jacket",
    price: 1999,
    image: "https://picsum.photos/300?random=5",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 8
  }
];

const importData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Products Seeded Successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

importData();
