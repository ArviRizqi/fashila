import { Router } from "express";
import {
  addAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
} from "../../controllers/identity/address.controller.js";

const router = Router();

router.post("/",     addAddress);       // POST   /api/v1/addresses
router.get("/",      getAddresses);     // GET    /api/v1/addresses
router.put("/:id",   updateAddress);    // PUT    /api/v1/addresses/:id
router.delete("/:id",deleteAddress);    // DELETE /api/v1/addresses/:id

export default router;
