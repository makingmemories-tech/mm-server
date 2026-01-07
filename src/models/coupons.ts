import { model, PaginateModel, Schema, Types } from "mongoose";
import { COUPON_DISCOUNT_TYPE } from "../constants/coupon";
import { MODELS } from "../constants/models";
import mongoosePaginate from "mongoose-paginate-v2";

interface ICoupon {
    discountType: string;
    value: number;
    maxDiscount?: number;
    minOrderValue?: number;
    usageLimit?: number;
    perUserLimit?: number;
    applicableProducts: Types.ObjectId[];
    applicableCategories: Types.ObjectId[];
    applicableUsers: Types.ObjectId[];
    applicableOnlyFirstOrder?: boolean;
    startDate?: Date;
    expiryDate?: Date;
    isActive?: boolean;
    createdAt: Date;
    updatedAt: Date;
};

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

const schema = new Schema<ICoupon>({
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

schema.plugin(mongoosePaginate);

const Coupons = model<ICoupon, PaginateModel<ICoupon>>(MODELS.COUPONS, schema);
export default Coupons;