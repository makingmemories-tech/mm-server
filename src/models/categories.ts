import { model, Schema } from "mongoose";
import { MODELS } from "../constants/models";
import { MediaSchema } from "./embeddings/media";

const schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    media: [MediaSchema],
    isDeleted: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});

export default model(MODELS.CATEGORIES, schema);