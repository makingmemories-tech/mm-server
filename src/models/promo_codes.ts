import { model, PaginateModel, Schema, Types } from "mongoose";
import { MODELS } from "../constants/models";
import mongoosePaginate from "mongoose-paginate-v2";

interface IPromoCode {
    code: string;
    couponId: Types.ObjectId;
    settings: {
        redemptionLimit?: number;
        expirationDate?: Date;
    };
}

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
        redemptionLimit: Number,
        expirationDate: Date,
    },
}, {
    timestamps: true,
});

schema.plugin(mongoosePaginate);

const PromoCodes = model<IPromoCode, PaginateModel<IPromoCode>>(MODELS.PROMO_CODES, schema);
export default PromoCodes;