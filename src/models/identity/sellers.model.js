import mongoose, {Schema} from "mongoose";

const addressSchema = new Schema({
    user_id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    store_name: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        minLength: 6,
        maxLength: 50,
    },
    store_slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    rating: {
        type: Number,
        default: 0,
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active",
    },
}, {timestamps: true});

export const Seller = mongoose.model("Seller", addressSchema);