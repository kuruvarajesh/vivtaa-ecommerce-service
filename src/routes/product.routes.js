import express from 'express'
import Product  from '../models/Product.js';
import authMiddleware from '../middleware/auth.middleware.js';

const router = express.Router();

/**
 * GET /api/products
 * Protected Route
 */
router.get("/", authMiddleware, async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

/**
 * GET /api/products/:id
 * Protected Route
 */
router.get("/:id", authMiddleware, async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

export default router;
