import mongoose, {Schema} from "mongoose";

const ordersPromotionsSchema = new Schema({
    order_id: {
        type: Schema.Types.ObjectId,
        ref: "Order",
        required: true,
    },
    promotion_id: {
        type: Schema.Types.ObjectId,
        ref: "Promotion",
        required: true,
    },
    discount_applied: {
        type: Number,
        required: true,
    },
}, {timestamps: false});

export const OrderPromotion = mongoose.model("OrderPromotion", ordersPromotionsSchema);