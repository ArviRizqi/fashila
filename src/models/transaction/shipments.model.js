import mongoose, {Schema} from "mongoose";

const shipementSchema = new Schema({
    order_item_id: {
        type: Schema.Types.ObjectId,
        ref: "OrderItem",
        required: true,
    },
    courier: {
        type: String,
        required: true,
    },
    tracking_number: {
        type: String,
        required: true,
        unique: true,
    },
    status: {
        type: String,
        enum: ["pending", "shipped", "delivered", "returned"],
        default: "pending",
    },
}, {timestamps: true});

export const Shipment = mongoose.model("Shipment", shipementSchema);