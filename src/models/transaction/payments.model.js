import mongoose, {Schema} from "mongoose";

const paymentSchema = new Schema({
    order_id: {
        type: Schema.Types.ObjectId,
        ref: "Order",
        required: true,
    },
    gateway: {
        type: String,
        required: true,
    },
    gateway_ref: {
        type: String,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ["pending", "completed", "failed"],
        default: "pending",
    },
}, {timestamps: true});

export const Payment = mongoose.model("Payment", paymentSchema);