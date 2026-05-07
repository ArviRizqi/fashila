import mongoose, {Schema} from "mongoose";

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        minLength: 6,
        maxLength: 20,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    phone: {
        type: String,
        required: false,
    },
    password: {
        type: String,
        required: true,
        minLength: 6,
        trim: true,

    },
    role: {
        type: String,
        enum: ["customer","seller", "admin"],
        default: "customer",
    },

}, {timestamps: true});

export const User = mongoose.model("User", userSchema);