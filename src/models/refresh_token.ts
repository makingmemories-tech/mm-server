import mongoose, { Schema } from "mongoose";
import { MODELS } from "../constants/models";

const schema = new mongoose.Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.USERS,
        required: true,
    },
    token: {
        type: String,
        required: true,
    },
    expiresAt: {
        type: Date,
        required: true,
    }
}, {
    timestamps: true,
});

export default mongoose.model(MODELS.REFRESH_TOKENS, schema);