import { Router } from "express";
import {
  createOrder,
  getOrder,
  updateOrder,
  deleteOrder,
  getOrdersByUser,
  getAllOrders,
} from "../../controllers/transaction/order.controller.js";

const router = Router();

router.post("/",              createOrder);      // POST   /api/v1/orders
router.get("/",               getAllOrders);      // GET    /api/v1/orders          (admin)
router.get("/user/:user_id",  getOrdersByUser);  // GET    /api/v1/orders/user/:user_id
router.get("/:id",            getOrder);         // GET    /api/v1/orders/:id
router.put("/:id",            updateOrder);      // PUT    /api/v1/orders/:id  (update status)
router.delete("/:id",         deleteOrder);      // DELETE /api/v1/orders/:id

export default router;
