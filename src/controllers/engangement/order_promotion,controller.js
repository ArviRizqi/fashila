import {oerderPromtion} from '../../services/engangement/order_promotion.service.js';

export const applyPromotionToOrder = async (req, res) => {
    try {
        const {order_id, promotion_code} = req.body;
        const result = await applyPromotionToOrder(order_id, promotion_code);
        if (result.success) {
            res.status(200).json({message: "Promotion applied successfully", orderPromotion: result.orderPromotion});
        } else {
            res.status(400).json({message: result.message});
        }
    } catch (error) {
        res.status(500).json({message: "Error applying promotion", error: error.message});
    }
};

export const removePromotionFromOrder = async (req, res) => {
    try {
        const {order_id, promotion_code} = req.body;
        const result = await removePromotionFromOrder(order_id, promotion_code);
        if (result.success) {
            res.status(200).json({message: "Promotion removed successfully"});
        } else {
            res.status(400).json({message: result.message});
        }
    } catch (error) {
        res.status(500).json({message: "Error removing promotion", error: error.message});
    }
};

export const getPromotionsForOrder = async (req, res) => {
    try {
        const {order_id} = req.params;
        const promotions = await getPromotionsForOrder(order_id);
        res.status(200).json({promotions});
    } catch (error) {
        res.status(500).json({message: "Error fetching promotions for order", error: error.message});
    }
};
