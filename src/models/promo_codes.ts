import { model, Schema, Types } from "mongoose";
import { MODELS } from "../constants/models";

interface IPromoCode {
    code: string;
    couponId: Types.ObjectId;
    settings: {
        redemptionCount?: number;
        redemptionLimit: number;
        expirationDate?: Date;
    };
}

const schema = new Schema<IPromoCode>({
    code: {
        type: String,
        required: true,
        uppercase: true,
        unique: true,
        trim: true,
    },
    couponId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.COUPONS,
        required: true,
    },
    settings: {
        redemptionCount: Number,
        redemptionLimit: {
            type: Number,
            default: 0,
        },
        expirationDate: Date,
    },
}, {
    timestamps: true,
});

const PromoCodes = model(MODELS.PROMO_CODES, schema);
export default PromoCodes;