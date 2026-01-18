import { model, Schema } from "mongoose";
import { MODELS } from "../constants/models";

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
    designId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.DESIGNS,
        required: true,
    },
    quantity: {
        type: Number,
    },
    paymentId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.PAYMENTS,
    }
}, {
    timestamps: true,
});

schema.index({
    userId: 1,
    productId: 1,
    designId: 1,
}, {
    unique: true,
    partialFilterExpression: {
        paymentId: { $exists: false },
    },
})

export default model(MODELS.CART, schema);