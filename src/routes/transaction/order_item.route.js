import { Router } from "express";
import {
  createOrderItem,
  getOrderItem,
  updateOrderItem,
  deleteOrderItem,
  getOrderItemsByOrder,
  getOrderItemsBySeller,
} from "../../controllers/transaction/order_items.controller.js";

const router = Router();

router.post("/",                   createOrderItem);       // POST   /api/v1/order-items
router.get("/order/:order_id",     getOrderItemsByOrder);  // GET    /api/v1/order-items/order/:order_id
router.get("/seller/:seller_id",   getOrderItemsBySeller); // GET    /api/v1/order-items/seller/:seller_id
router.get("/:id",                 getOrderItem);          // GET    /api/v1/order-items/:id
router.put("/:id",                 updateOrderItem);       // PUT    /api/v1/order-items/:id
router.delete("/:id",              deleteOrderItem);       // DELETE /api/v1/order-items/:id

export default router;
