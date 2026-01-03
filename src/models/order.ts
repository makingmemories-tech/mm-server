import { model, Schema } from "mongoose";
import { MODELS } from "../constants/models";

const schema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.USERS,
        required: true,
    },
    paymentId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.PAYMENTS,
        required: true,
    },
    addressId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.ADDRESSES,
        required: true,
    },
    totalAmount: {
        type: Number,
        required: true,
    },
    shippingLink: {
        type: String,
    },
});

export default model(MODELS.ORDERS, schema);