import mongoose, {Schema} from "mongoose";

const promotionsSchema = new Schema({
    code: {
        type: String,
        required: true,
        unique: true,
    },
    type: {
        type: String,
        enum: ["percentage", "fixed"],
        required: true,
    },
    value: {
        type: Number,
        required: true,
    },
    max_uses: {
        type: Number,
        required: true,
    },
    starts_at: {
        type: Date,
        required: true,
    },
    expires_at: {
        type: Date,
        required: true,
    },
}, {timestamps: true});

export const Promotion = mongoose.model("Promotion", promotionsSchema);