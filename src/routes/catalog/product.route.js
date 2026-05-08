import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByCategoryId,
  getProductsBySellerId,
  getProductsByName,
} from "../../controllers/catalog/product.controller.js";

const router = Router();

router.post("/",                           createProduct);           // POST   /api/v1/products
router.get("/",                            getProducts);             // GET    /api/v1/products
router.get("/search",                      getProductsByName);       // GET    /api/v1/products/search?name=...
router.get("/category/:categoryId",        getProductsByCategoryId); // GET    /api/v1/products/category/:categoryId
router.get("/seller/:sellerId",            getProductsBySellerId);   // GET    /api/v1/products/seller/:sellerId
router.get("/:id",                         getProductById);          // GET    /api/v1/products/:id
router.put("/:id",                         updateProduct);           // PUT    /api/v1/products/:id
router.delete("/:id",                      deleteProduct);           // DELETE /api/v1/products/:id

export default router;
