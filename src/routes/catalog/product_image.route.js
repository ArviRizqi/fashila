import { Router } from "express";
import {
  createProductImage,
  getProductImageById,
  updateProductImage,
  deleteProductImage,
  getProductImagesByProductId,
} from "../../controllers/catalog/product_image.controller.js";

const router = Router();

router.post("/",                            createProductImage);         // POST   /api/v1/product-images
router.get("/product/:productId",           getProductImagesByProductId);// GET    /api/v1/product-images/product/:productId
router.get("/:id",                          getProductImageById);        // GET    /api/v1/product-images/:id
router.put("/:id",                          updateProductImage);         // PUT    /api/v1/product-images/:id
router.delete("/:id",                       deleteProductImage);         // DELETE /api/v1/product-images/:id

export default router;
