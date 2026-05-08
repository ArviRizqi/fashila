import { OrderPromotion } from '../../models/engagement/order_promotions.model.js';
import { Promotion } from '../../models/engagement/promotions.model.js';

export const applyPromotionToOrder = async (req, res) => {
    try {
        const {order_id, promotion_code} = req.body;
        const promotion = await Promotion.findOne({code: promotion_code});
        if(!promotion) return res.status(404).json({message: "Promotion not found"});

        const orderPromotion = new OrderPromotion({
            order_id,
            promotion_id: promotion._id,
            discount_applied: promotion.value
        });
        await orderPromotion.save();
        res.status(200).json({message: "Promotion applied successfully", orderPromotion});
    } catch (error) {
        res.status(500).json({message: "Error applying promotion", error: error.message});
    }
};

export const removePromotionFromOrder = async (req, res) => {
    try {
        const {order_id, promotion_code} = req.body;
        const promotion = await Promotion.findOne({code: promotion_code});
        if(!promotion) return res.status(404).json({message: "Promotion not found"});

        await OrderPromotion.findOneAndDelete({order_id, promotion_id: promotion._id});
        res.status(200).json({message: "Promotion removed successfully"});
    } catch (error) {
        res.status(500).json({message: "Error removing promotion", error: error.message});
    }
};

export const getPromotionsForOrder = async (req, res) => {
    try {
        const {order_id} = req.params;
        const promotions = await OrderPromotion.find({order_id}).populate("promotion_id");
        res.status(200).json({promotions});
    } catch (error) {
        res.status(500).json({message: "Error fetching promotions for order", error: error.message});
    }
};
