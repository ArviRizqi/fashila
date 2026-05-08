import { Router } from "express";
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} from "../../controllers/identity/notifications.controller.js";

const router = Router();

router.get("/",            getNotifications);    // GET    /api/v1/notifications
router.patch("/read-all",  markAllAsRead);        // PATCH  /api/v1/notifications/read-all
router.patch("/:id/read",  markAsRead);           // PATCH  /api/v1/notifications/:id/read
router.delete("/:id",      deleteNotification);   // DELETE /api/v1/notifications/:id

export default router;
