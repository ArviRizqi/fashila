import { Router } from "express";
import {
  createCart,
  getCart,
  updateCart,
  deleteCart,
} from "../../controllers/transaction/cart.controller.js";

const router = Router();

router.post("/",     createCart);   // POST   /api/v1/carts
router.get("/:id",   getCart);      // GET    /api/v1/carts/:id
router.put("/:id",   updateCart);   // PUT    /api/v1/carts/:id
router.delete("/:id",deleteCart);   // DELETE /api/v1/carts/:id

export default router;
