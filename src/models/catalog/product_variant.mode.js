import mongoose, {Schema} from "mongoose";

const variantSchema = new Schema({
    product_id: {
        type: Schema.Types.ObjectId,
        ref: "Product",
        required: true,
    },
    sku: {
        type: String,
        required: true,
        unique: true,
    },
    attributes: {
        type: Map,
        of: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    stock: {
        type: Number,
        required: true,
    },
}, {timestamps: true});

export const productVariant = mongoose.model("ProductVariant", variantSchema);