import { Router } from "express";
import {
  createPayment,
  getPayment,
  getPaymentsByOrder,
  updatePayment,
  deletePayment,
} from "../../controllers/transaction/payments.controller.js";

const router = Router();

router.post("/",              createPayment);      // POST   /api/v1/payments
router.get("/order/:order_id",getPaymentsByOrder); // GET    /api/v1/payments/order/:order_id
router.get("/:id",            getPayment);         // GET    /api/v1/payments/:id
router.put("/:id",            updatePayment);      // PUT    /api/v1/payments/:id  (update status)
router.delete("/:id",         deletePayment);      // DELETE /api/v1/payments/:id

export default router;
