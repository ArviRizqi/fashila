import {Payment} from "../../models/transaction/payments.model.js";

export const createPayment = async (req, res) => {
    try {
        const {order_id, amount, payment_method} = req.body;
        const payment = new Payment({order_id, amount, payment_method});
        await payment.save();
        res.status(201).json(payment);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getPayment = async (req, res) => {
    try {
        const {id} = req.params;
        const payment = await Payment.findById(id).populate("order_id");
        if (!payment) {
            return res.status(404).json({error: "Payment not found"});
        }
        res.json(payment);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getPaymentsByOrder = async (req, res) => {
    try {
        const {order_id} = req.params;
        const payments = await Payment.find({order_id}).populate("order_id");
        res.json(payments);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const updatePayment = async (req, res) => {
    try {
        const {id} = req.params;
        const {status} = req.body;
        const payment = await Payment
            .findByIdAndUpdate(id, {status}, {new: true})
            .populate("order_id");
        if (!payment) {
            return res.status(404).json({error: "Payment not found"});
        }
        res.json(payment);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const deletePayment = async (req, res) => {
    try {
        const {id} = req.params;
        const payment = await Payment.findByIdAndDelete(id);
        if (!payment) {
            return res.status(404).json({error: "Payment not found"});
        }
        res.json({message: "Payment deleted"});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};
