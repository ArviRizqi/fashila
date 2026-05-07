import mongoose, {Schema} from "mongoose";

const odersSchema = new Schema({
    user_id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    address_id: {
        type: Schema.Types.ObjectId,
        ref: "Address",
        required: true,
    },
    order_number: {
        type: String,
        required: true,
        unique: true,
    },
    total_amount: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
        default: "pending",
    },
}, {timestamps: true});

export const Order = mongoose.model("Order", odersSchema);
