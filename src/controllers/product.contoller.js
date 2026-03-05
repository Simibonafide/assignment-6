import * as productService from "../services/product.service.js";
import asyncHandler from "../utils/asyncHandler.js";

const getProducts = asyncHandler(async (req, res, next) => {
  const products = await productService.getAll();
  res.json({
    success: true,
    data: products,
  });
});

const createProduct = asyncHandler(async (req, res, next) => {
  const product = await productService.createProduct(req.body);
  res.status(201).json({
    success: true,
    data: product,
  });
});

const updateProduct = asyncHandler(async (req, res, next) => {
  const updated = await productService.updateProduct(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({
      success: false,
      data: updated,
    });
  }
  return res.json({
    success: true,
    data: updated,
  });
});

const pacthProduct = asyncHandler(async (req, res, next) => {
  const updated = await productService.pacthProduct(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({
      success: false,
      data: updated,
    });
  }
  return res.json({
    success: true,
    data: updated,
  });
});

const deleteProduct = asyncHandler(async (req, res, next) => {
  const deleted = await productService.deleteProduct(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      success: false,
    });
  }
  res.status(204).json();
});

export {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  pacthProduct,
};
