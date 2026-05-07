import mongoose, {Schema} from "mongoose";

const productImageSchema = new Schema({
    product_id: {
        type: Schema.Types.ObjectId,
        ref: "Product",
        required: true,
    },
    url: {
        type: String,
        required: true,
    },
    sort_order: {
        type: Number,
        required: true,
    },

    is_primary: {
        type: Boolean,
        default: false,
    },
});

export const ProductImage = mongoose.model("ProductImage", productImageSchema);