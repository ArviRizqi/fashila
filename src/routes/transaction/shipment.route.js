import { Router } from "express";
import {
  createShipment,
  getShipment,
  updateShipment,
  deleteShipment,
  getShipmentsByOrder,
} from "../../controllers/transaction/shipments.controller.js";

const router = Router();

router.post("/",               createShipment);     // POST   /api/v1/shipments
router.get("/order/:order_id", getShipmentsByOrder);// GET    /api/v1/shipments/order/:order_id
router.get("/:id",             getShipment);        // GET    /api/v1/shipments/:id
router.put("/:id",             updateShipment);     // PUT    /api/v1/shipments/:id
router.delete("/:id",          deleteShipment);     // DELETE /api/v1/shipments/:id

export default router;
