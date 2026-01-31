import { model, Schema } from "mongoose";
import { MODELS } from "../constants/models";

const schema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.USERS,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    phoneNumber: {
        code: {
            type: String,
        },
        digits: {
            type: String,
        },
    },
    country: {
        type: String,
    },
    state: {
        type: String,
    },
    city: {
        type: String,
    },
    address: {
        type: String,
    },
    pincode: {
        type: String,
    },
    isDefault: {
        type: Boolean,
        default: false,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});

export default model(MODELS.ADDRESSES, schema);