import mongoose, {Schema} from "mongoose";

const productSchema = new Schema({
    seller_id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    category_id: {
        type: Schema.Types.ObjectId,
        ref: "Category",
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ["available", "out_of_stock"],
        default: "available",
    },
}, {timestamps: true});

export const Product = mongoose.model("Product", productSchema);