import { Router } from "express";
import {
  createSeller,
  getSeller,
  updateSeller,
  deleteSeller,
} from "../../controllers/identity/seller.controller.js";

const router = Router();

router.post("/",    createSeller);  // POST   /api/v1/sellers
router.get("/",     getSeller);     // GET    /api/v1/sellers  (seller milik user yg login)
router.put("/",     updateSeller);  // PUT    /api/v1/sellers
router.delete("/",  deleteSeller);  // DELETE /api/v1/sellers

export default router;
