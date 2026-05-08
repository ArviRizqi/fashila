import {Notification} from "../../models/identity/notifications.model.js";

export const getNotifications = async (req, res) => {
    try {
        const user_id = req.user.id;
        const notifications = await Notification.find({ user_id }).sort({ createdAt: -1 });
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const markAsRead = async (req, res) => {
    try {
        const user_id = req.user.id;
        const notification = await Notification.findOne({ _id: req.params.id, user_id });
        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }
        notification.is_read = true;
        await notification.save();
        res.json({ message: "Notification marked as read", notification });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteNotification = async (req, res) => {
    try {
        const user_id = req.user.id;
        const notification = await Notification.findOne({ _id: req.params.id, user_id });
        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }
        await notification.remove();
        res.json({ message: "Notification deleted successfully" });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createNotification = async (user_id, type, title) => {
    try {
        const newNotification = new Notification({ user_id, type, title }); 
        await newNotification.save();
        return newNotification;
    } catch (error) {
        console.error("Error creating notification:", error);
        throw error;
    }
};

export const markAllAsRead = async (req, res) => {
    try {
        const user_id = req.user.id;
        await Notification.updateMany({ user_id }, { is_read: true });
        res.json({ message: "All notifications marked as read" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};