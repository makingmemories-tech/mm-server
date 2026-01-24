import { model, Schema } from "mongoose";
import { MODELS } from "../constants/models";
import { MediaSchema } from "./embeddings/media";
import { Media } from "../@types/media";

interface ICategory {
    name: string;
    description: string;
    media: Media[];
    isDeleted: boolean;
}

const schema = new Schema<ICategory>({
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