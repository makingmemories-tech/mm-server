import { model, Schema } from "mongoose";
import { MODELS } from "../constants/models";
import { PAYMENT_STATUS } from "../constants/payment";

const schema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.USERS,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    currency: {
        type: String,
        required: true,
    },
    razorpayOrderId: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        required: true,
        enum: Object.values(PAYMENT_STATUS),
    },
    addressId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.ADDRESSES,
        required: true,
    },
}, {
    timestamps: true,
});

const Payments = model(MODELS.PAYMENTS, schema);
export default Payments;