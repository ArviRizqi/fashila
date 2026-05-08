import { Router } from "express";
import {
  getUserProfile,
  updateUserProfile,
  deleteUserProfile,
} from "../../controllers/identity/user_profiles.controller.js";

const router = Router();

router.get("/",    getUserProfile);     // GET    /api/v1/profiles
router.put("/",    updateUserProfile);  // PUT    /api/v1/profiles  (upsert)
router.delete("/", deleteUserProfile);  // DELETE /api/v1/profiles

export default router;
