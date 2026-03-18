import express from "express";
import * as productController from "../controllers/product.contoller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", productController.getProducts);
router.post("/", authMiddleware, productController.createProduct);
router.patch("/:id", authMiddleware, productController.updateProduct);
router.delete("/:id", authMiddleware, productController.deleteProduct);

export default router;
