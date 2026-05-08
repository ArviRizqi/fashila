import mongoose from "mongoose";
const { Schema } = mongoose;

const userProfileSchema = new Schema({
    user_id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }, 
    full_name: {
        type: String,
        required: true,
    },
    avatar_url: {
        type: String,
        required: false,
    },
    date_of_birth: {
        type: Date,
        required: true,
    },
}, { timestamps: true });

export const UserProfile = mongoose.model("UserProfile", userProfileSchema);