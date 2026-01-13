import { model, Schema } from "mongoose";
import { MODELS } from "../constants/models";
import { PAYMENT_STATUS } from "../constants/payment";
import { PricingSchema } from "./embeddings/pricing";

const schema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.USERS,
        required: true,
    },
    priceDetails: {
        type: PricingSchema,
        required: true,
    },
    razorpayOrderId: {
        type: String,
        required: true,
    },
    razorpayPaymentId: {
        type: String,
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
    appliedCouponId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.COUPONS,
    },
    appliedPromoCodeId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.PROMO_CODES,
    },
}, {
    timestamps: true,
});

const Payments = model(MODELS.PAYMENTS, schema);
export default Payments;