import {OrderItem} from "../../models/transaction/order_items.model.js";

export const createOrderItem = async (req, res) => {
    try {
        const {order_id, variant_id, seller_id, quantity, unit_price} = req.body;
        const orderItem = new OrderItem({order_id, variant_id, seller_id, quantity, unit_price});
        await orderItem.save();
        res.status(201).json(orderItem);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getOrderItem = async (req, res) => {
    try {
        const {id} = req.params;
        const orderItem = await OrderItem.findById(id).populate("variant_id").populate("seller_id");
        if (!orderItem) {
            return res.status(404).json({error: "Order item not found"});
        }
        res.json(orderItem);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const updateOrderItem = async (req, res) => {
    try {
        const {id} = req.params;
        const {quantity, unit_price, status} = req.body;
        const orderItem = await OrderItem
            .findByIdAndUpdate(id, {quantity, unit_price, status}, {new: true})
            .populate("variant_id")
            .populate("seller_id");
        if (!orderItem) {
            return res.status(404).json({error: "Order item not found"});
        }
        res.json(orderItem);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const deleteOrderItem = async (req, res) => {
    try {
        const {id} = req.params;
        const orderItem = await OrderItem.findByIdAndDelete(id);
        if (!orderItem) {
            return res.status(404).json({error: "Order item not found"});
        }
        res.json({message: "Order item deleted"});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getOrderItemsByOrder = async (req, res) => {
    try {
        const {order_id} = req.params;
        const orderItems = await OrderItem.find({order_id}).populate("variant_id").populate("seller_id");
        res.json(orderItems);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getOrderItemsBySeller = async (req, res) => {
    try {
        const {seller_id} = req.params;
        const orderItems = await OrderItem.find({seller_id}).populate("variant_id").populate("order_id");
        res.json(orderItems);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};