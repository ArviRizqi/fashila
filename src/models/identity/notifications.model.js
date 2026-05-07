import mongoose, {Schema} from "mongoose";

const addressSchema = new Schema({
    user_id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    type:{
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    is_read: {
        type: Boolean,
        default: false,
    },
}, {timestamps: true});

export const Notification = mongoose.model("Notification", addressSchema);