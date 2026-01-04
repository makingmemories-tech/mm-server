import { model, Schema } from "mongoose";
import { COUPON_DISCOUNT_TYPE } from "../constants/coupon";
import { MODELS } from "../constants/models";

const schema = new Schema({
    discountType: {
        type: String,
        enum: Object.values(COUPON_DISCOUNT_TYPE),
        required: true,
    },
    value: {
        type: Number,
        required: true,
    },
    maxDiscount: Number,
    minOrderValue: Number,
    usageLimit: Number,
    perUserLimit: Number,
    applicableProducts: [Schema.Types.ObjectId],
    applicableCategories: [Schema.Types.ObjectId],
    applicableUsers: [Schema.Types.ObjectId],
    applicableOnlyFirstOrder: Boolean,
    startDate: Date,
    expiryDate: Date,
    isActive: Boolean,
}, {
    timestamps: true,
});

const Coupons = model(MODELS.COUPONS, schema);
export default Coupons;