import { Router } from "express";
import {
  registerUser,
  loginUser,
  registerAdmin,
  loginAdmin,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../../controllers/identity/user.controller.js";

const router = Router();

// ── Auth ──────────────────────────────────────────────────
router.post("/register",       registerUser);   // POST /api/v1/users/register
router.post("/login",          loginUser);       // POST /api/v1/users/login
router.post("/admin/register", registerAdmin);   // POST /api/v1/users/admin/register
router.post("/admin/login",    loginAdmin);      // POST /api/v1/users/admin/login

// ── CRUD ──────────────────────────────────────────────────
router.get("/",        getUsers);                // GET  /api/v1/users
router.get("/:id",    getUserById);              // GET  /api/v1/users/:id
router.put("/:id",    updateUser);               // PUT  /api/v1/users/:id
router.delete("/:id", deleteUser);               // DELETE /api/v1/users/:id

export default router;
