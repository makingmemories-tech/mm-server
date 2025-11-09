import { model, Schema } from "mongoose";
import { MODELS } from "../constants/models";

const schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    media: [{
        url: String,
        dimensions: {
            width: Number,
            height: Number,
        },
        isThumbnail: Boolean,
    }],
}, {
    timestamps: true,
});

export default model(MODELS.CATEGORIES, schema);