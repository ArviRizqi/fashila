import {Order} from "../../models/transaction/orders.model.js";

export const createOrder = async (req, res) => {
    try {
        const {user_id, address_id, order_number, total_amount} = req.body;
        const order = new Order({user_id, address_id, order_number, total_amount});
        await order.save();
        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getOrder = async (req, res) => {
    try {
        const {id} = req.params;
        const order = await Order.findById(id).populate("user_id").populate("address_id");
        if (!order) {
            return res.status(404).json({error: "Order not found"});
        }
        res.json(order);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const updateOrder = async (req, res) => {
    try {
        const {id} = req.params;
        const {status} = req.body;
        const order = await Order.findByIdAndUpdate(id, {status}, {new: true}).populate("user_id").populate("address_id");
        if (!order) {
            return res.status(404).json({error: "Order not found"});
        }
        res.json(order);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const deleteOrder = async (req, res) => {
    try {
        const {id} = req.params;
        const order = await Order.findByIdAndDelete(id);
        if (!order) {
            return res.status(404).json({error: "Order not found"});
        }
        res.json({message: "Order deleted"});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getOrdersByUser = async (req, res) => {
    try {
        const {user_id} = req.params;
        const orders = await Order.find({user_id}).populate("address_id");
        res.json(orders);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("user_id").populate("address_id");
        res.json(orders);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};
