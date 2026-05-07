import mongoose, {Schema} from "mongoose";

const addressSchema = new Schema({
    user_id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    label: {
        type: String,
        required: true,
    },
    city: {
        type: String,
        required: true,
    },
    province: {
        type: String,
        required: true,
    },
    is_default: {
        type: Boolean,
        default: false,
    },
}, {timestamps: true});

export const Address = mongoose.model("Address", addressSchema);