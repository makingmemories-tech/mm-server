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
}, {
    timestamps: true,
});

export default model(MODELS.CATEGORIES, schema);