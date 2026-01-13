import { model, PaginateModel, Schema, Types } from "mongoose";
import { MODELS } from "../constants/models";
import { PricingSchema } from "./embeddings/pricing";
import mongoosePaginate from 'mongoose-paginate-v2';
import { Pricing } from "../@types/pricing";
import { ORDER_REFUND_STATUS } from "../constants/order";

const myCustomLabels = {
    totalDocs: 'itemCount',
    docs: 'data',
    limit: 'perPage',
    page: 'currentPage',
    nextPage: 'next',
    prevPage: 'prev',
    totalPages: 'pageCount',
    pagingCounter: 'slNo',
    meta: 'paginator',
};
mongoosePaginate.paginate.options = { customLabels: myCustomLabels };

export interface IOrder {
    userId: string;
    paymentId: string;
    addressId: string;
    priceDetails: Pricing;
    totalItems: number;
    shippingLink?: string;
    appliedPromoCodeId?: Types.ObjectId;
    appliedCouponId?: Types.ObjectId;
    isRefunded?: boolean;
    refundAmount?: number;
}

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
    priceDetails: {
        type: PricingSchema,
        required: true,
    },
    totalItems: {
        type: Number,
        default: 0,
    },
    shippingLink: {
        type: String,
    },
    appliedPromoCodeId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.PROMO_CODES,
    },
    appliedCouponId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.COUPONS,
    },
    refundStatus: {
        type: String,
        enum: Object.values(ORDER_REFUND_STATUS),
        default: ORDER_REFUND_STATUS.NONE,
    },
    refundAmount: {
        type: Number,
    },
}, {
    timestamps: true,
});

schema.plugin(mongoosePaginate);

export default model<IOrder, PaginateModel<IOrder>>(MODELS.ORDERS, schema);