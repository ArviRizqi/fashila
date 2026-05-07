import mongoose, {Schema} from "mongoose";

const categoriesSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        required: true,
        unique: true,
    },
    depth: {
        type: Number,
        required: true,
    },
}, {timestamps: true});

export const Category = mongoose.model("Category", categoriesSchema);