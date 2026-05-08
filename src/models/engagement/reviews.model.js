import mongoose, {Schema} from "mongoose";

const reviewSchema = new Schema({
    order_item_id: {
        type: Schema.Types.ObjectId,
        ref: "OrderItem",
        required: true,
    },
    user_id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    product_id: {
        type: Schema.Types.ObjectId,
        ref: "Product",
        required: true,
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    comment: {
        type: String,
        required: false,
    },
    is_verified: {
        type: Boolean,
        default: false,
    },
}, {timestamps: true});

export const Review = mongoose.model("Review", reviewSchema);