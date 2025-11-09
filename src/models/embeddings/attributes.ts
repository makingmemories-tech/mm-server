import { Schema } from "mongoose";
import { MediaSchema } from "./media";

export const AttributeSchema = new Schema({
    type: {
        type: String,
        required: true,
    },
    options: [{
        label: String,
        value: String,
        media: MediaSchema,
    }],
});