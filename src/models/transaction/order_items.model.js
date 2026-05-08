import mongoose, {Schema} from "mongoose";

const ordersItemsSchema = new Schema({
    order_id: {
        type: Schema.Types.ObjectId,
        ref: "Order",
        required: true,
    },
    variant_id: {
        type: Schema.Types.ObjectId,
        ref: "productVariant",
        required: true,
    },
    seller_id: {
        type: Schema.Types.ObjectId,
        ref: "Seller",
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
        min: 1,
    },
    unit_price: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ["pending", "shipped", "delivered", "cancelled"],
        default: "pending",
    },
}, {timestamps: true});

export const OrderItem = mongoose.model("OrderItem", ordersItemsSchema);