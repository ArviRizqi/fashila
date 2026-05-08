import { Router } from "express";
import {
  applyPromotionToOrder,
  removePromotionFromOrder,
  getPromotionsForOrder,
} from "../../controllers/engagement/order_promotion.controller.js";

const router = Router();

router.post("/apply",            applyPromotionToOrder);   // POST   /api/v1/order-promotions/apply
router.post("/remove",           removePromotionFromOrder);// POST   /api/v1/order-promotions/remove
router.get("/order/:order_id",   getPromotionsForOrder);   // GET    /api/v1/order-promotions/order/:order_id

export default router;
