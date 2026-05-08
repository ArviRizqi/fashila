import {Promotion} from "../../models/engangement/promotions.model.js";

export const createPromotion = async (req, res) => {
    try {        
        const {code, type, value, max_uses, starts_at, expires_at} = req.body;
        const promotion = new Promotion({
            code,
            type,
            value,
            max_uses,
            starts_at,
            expires_at,
        });
        await promotion.save();
        res.status(201).json({message: "Promotion created successfully", promotion});
    } catch (error) {
        res.status(500).json({message: "Error creating promotion", error: error.message});
    }
};

export const getPromotionByCode = async (req, res) => {
    try {
        const {code} = req.params;
        const promotion = await Promotion.findOne({code});
        if (!promotion) {
            return res.status(404).json({message: "Promotion not found"});
        }
        res.status(200).json({promotion});
    } catch (error) {
        res.status(500).json({message: "Error fetching promotion", error: error.message});
    }
};

export const deletePromotion = async (req, res) => {
    try {
        const {code} = req.params;
        const promotion = await Promotion.findOneAndDelete({code});
        if (!promotion) {
            return res.status(404).json({message: "Promotion not found"});
        }
        res.status(200).json({message: "Promotion deleted successfully"});
    } catch (error) {
        res.status(500).json({message: "Error deleting promotion", error: error.message});
    }
};

export const getAllPromotions = async (req, res) => {
    try {
        const promotions = await Promotion.find();
        res.status(200).json({promotions});
    } catch (error) {
        res.status(500).json({message: "Error fetching promotions", error: error.message});
    }
};

export const updatePromotion = async (req, res) => {
    try {
        const {code} = req.params;
        const {type, value, max_uses, starts_at, expires_at} = req.body;
        const promotion = await Promotion.findOneAndUpdate(
            {code},
            {type, value, max_uses, starts_at, expires_at},
            {new: true}
        );
        if (!promotion) {
            return res.status(404).json({message: "Promotion not found"});
        }
        res.status(200).json({message: "Promotion updated successfully", promotion});
    } catch (error) {
        res.status(500).json({message: "Error updating promotion", error: error.message});
    }
};