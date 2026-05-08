import { Router } from "express";
import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} from "../../controllers/catalog/wishlist.controller.js";

const router = Router();

router.post("/",               addToWishlist);      // POST   /api/v1/wishlist
router.get("/",                getWishlist);         // GET    /api/v1/wishlist
router.delete("/:productId",   removeFromWishlist);  // DELETE /api/v1/wishlist/:productId

export default router;
