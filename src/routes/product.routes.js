import express from "express";
import * as productController from "../controllers/product.contoller.js";

const router = express.Router();

router.get("/", productController.getProducts);
router.post("/id", productController.createProduct);
router.put("/:id", productController.updateProduct);
router.patch("/product/:id", productController.pacthProduct);
router.delete("/:id", productController.deleteProduct);

export default router;
