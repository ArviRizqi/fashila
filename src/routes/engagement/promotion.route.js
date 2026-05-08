import { Router } from "express";
import {
  createPromotion,
  getAllPromotions,
  getPromotionByCode,
  updatePromotion,
  deletePromotion,
} from "../../controllers/engagement/promotion.controller.js";

const router = Router();

router.post("/",          createPromotion);    // POST   /api/v1/promotions
router.get("/",           getAllPromotions);   // GET    /api/v1/promotions
router.get("/:code",      getPromotionByCode); // GET    /api/v1/promotions/:code
router.put("/:code",      updatePromotion);    // PUT    /api/v1/promotions/:code
router.delete("/:code",   deletePromotion);    // DELETE /api/v1/promotions/:code

export default router;
