import express from "express";
import { getProducts, getProductById } from "../controllers/productController.js";

const router = express.Router();

// GET all products (with filters + search + pagination)
router.get("/", getProducts);

// GET a single product by ID
router.get("/:id", getProductById);

export default router;
