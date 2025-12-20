import { model, Schema } from "mongoose";
import { MODELS } from "../constants/models";

const ConfigSchema = new Schema({
    filters: {
        type: Object,
        required: true,
    },
    sorting: {
        type: Object,
        required: true,
    },
}, {
    strict: false,
    _id: false,
});

const schema = new Schema({
    version: {
        type: String,
        required: true,
    },
    identifier: {
        type: String,
        required: true,
    },
    config: ConfigSchema,
}, {
    timestamps: true,
});

export default model(MODELS.CONFIGS, schema);