import { model, Schema } from "mongoose";
import { MODELS } from "../constants/models";

const ConfigSchema = new Schema({
    filters: {
        type: [{
            id: String,
            heading: String,
            type: String,
            options: [{
                label: String,
                value: String,
                min: Number,
                max: Number,
            }],
            validations: {
                min: Number,
                max: Number,
                step: Number,
            },
            query: {
                dbKey: String,
                operator: String,
                params: [String],
            },
        }],
        default: undefined,
    },
    sorting: {
        type: {
            options: [{
                label: String,
                value: String,
                sort: {
                    dbKey: String,
                    order: Number,
                },
            }],
        },
        default: undefined,
    },
}, {
    _id: false,
});

const schema = new Schema({
    identifier: {
        type: String,
        required: true,
    },
    config: ConfigSchema,
    isActive: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});

export default model(MODELS.CONFIGS, schema);