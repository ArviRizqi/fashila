import { Router } from "express";
import {
  createReview,
  getReviewsForProduct,
  getReviewsByUser,
  verifyReview,
  deleteReview,
} from "../../controllers/engagement/reviews.controller.js";

const router = Router();

router.post("/",                      createReview);         // POST   /api/v1/reviews
router.get("/product/:product_id",    getReviewsForProduct); // GET    /api/v1/reviews/product/:product_id
router.get("/user/:user_id",          getReviewsByUser);     // GET    /api/v1/reviews/user/:user_id
router.patch("/:review_id/verify",    verifyReview);         // PATCH  /api/v1/reviews/:review_id/verify
router.delete("/:review_id",          deleteReview);         // DELETE /api/v1/reviews/:review_id

export default router;
