import { Router } from "express";
import {
  addToCart,
  getCartItems,
  updateCartItem,
  removeFromCart,
} from "../../controllers/transaction/cart_item.controller.js";

const router = Router();

router.post("/",             addToCart);      // POST   /api/v1/cart-items
router.get("/cart/:cart_id", getCartItems);   // GET    /api/v1/cart-items/cart/:cart_id
router.put("/:id",           updateCartItem); // PUT    /api/v1/cart-items/:id
router.delete("/:id",        removeFromCart); // DELETE /api/v1/cart-items/:id

export default router;
