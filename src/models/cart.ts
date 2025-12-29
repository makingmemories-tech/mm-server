import { model, Schema } from "mongoose";
import { MODELS } from "../constants/models";
import { MediaSchema } from "./embeddings/media";

const schema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.USERS,
        required: true,
    },
    productId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.PRODUCTS,
        required: true,
    },
    quantity: {
        type: Number,
    },
    customizedMedia: {
        type: [MediaSchema],
    }
}, {
    timestamps: true,
});

export default model(MODELS.CART, schema);