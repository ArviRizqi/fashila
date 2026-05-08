import { Router } from "express";
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../../controllers/catalog/categories.controller.js";

const router = Router();

router.post("/",     createCategory);    // POST   /api/v1/categories
router.get("/",      getCategories);     // GET    /api/v1/categories
router.get("/:id",   getCategoryById);   // GET    /api/v1/categories/:id
router.put("/:id",   updateCategory);    // PUT    /api/v1/categories/:id
router.delete("/:id",deleteCategory);    // DELETE /api/v1/categories/:id

export default router;
