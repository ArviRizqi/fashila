import {Shipement} from "../../models/transaction/shipments.model.js";

export const createShipment = async (req, res) => {
    try {
        const {order_id, shipment_number, carrier, tracking_number} = req.body;
        const shipment = new Shipement({order_id, shipment_number, carrier, tracking_number});
        await shipment.save();
        res.status(201).json(shipment);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getShipment = async (req, res) => {
    try {
        const {id} = req.params;
        const shipment = await Shipement.findById(id).populate("order_id");
        if (!shipment) {
            return res.status(404).json({error: "Shipment not found"});
        }
        res.json(shipment);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const updateShipment = async (req, res) => {
    try {
        const {id} = req.params;
        const {status} = req.body;
        const shipment = await Shipement
            .findByIdAndUpdate(id, {status}, {new: true})
            .populate("order_id");
        if (!shipment) {
            return res.status(404).json({error: "Shipment not found"});
        }
        res.json(shipment);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const deleteShipment = async (req, res) => {
    try {
        const {id} = req.params;
        const shipment = await Shipement.findByIdAndDelete(id);
        if (!shipment) {
            return res.status(404).json({error: "Shipment not found"});
        }
        res.json({message: "Shipment deleted"});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

export const getShipmentsByOrder = async (req, res) => {
    try {
        const {order_id} = req.params;
        const shipments = await Shipement.find({order_id}).populate("order_id");
        res.json(shipments);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};