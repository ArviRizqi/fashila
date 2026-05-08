import { Router } from "express";
import {
  createProductVariant,
  getProductVariantById,
  updateProductVariant,
  deleteProductVariant,
  getProductVariantsByProductId,
} from "../../controllers/catalog/product_variant.controller.js";

const router = Router();

router.post("/",                       createProductVariant);          // POST   /api/v1/product-variants
router.get("/product/:productId",      getProductVariantsByProductId); // GET    /api/v1/product-variants/product/:productId
router.get("/:id",                     getProductVariantById);         // GET    /api/v1/product-variants/:id
router.put("/:id",                     updateProductVariant);          // PUT    /api/v1/product-variants/:id
router.delete("/:id",                  deleteProductVariant);          // DELETE /api/v1/product-variants/:id

export default router;
