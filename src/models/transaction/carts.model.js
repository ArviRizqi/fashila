import mongoose, {Schema} from "mongoose";

const cartsSchema = new Schema({
    user_id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    expires_at: {
        type: Date,
        required: true,
    },
}, {timestamps: true});

export const Cart = mongoose.model("Cart", cartsSchema);