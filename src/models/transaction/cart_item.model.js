import mongoose, {Schema} from "mongoose";

const cartItemSchema = new Schema({
    cart_id: {
        type: Schema.Types.ObjectId,
        ref: "Cart", 
        required: true,
    },
    variant_id: {
        type: Schema.Types.ObjectId,
        ref: "productVariant",
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
        min: 1,
    },
}, {timestamps: true});

export const CartItem = mongoose.model("CartItem", cartItemSchema);