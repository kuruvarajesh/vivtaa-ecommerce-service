

import express from 'express'
import cors from 'cors'
import connectDB from './src/config/db.js'

import authRoutes from "./src/routes/auth.routes.js"
import productRoutes  from "./src/routes/product.routes.js"

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB Connection
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
});
