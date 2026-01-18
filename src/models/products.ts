import { model, PaginateModel, Schema } from 'mongoose';
import { MODELS } from '../constants/models';
import { PRODUCT_TYPE, TAX_TYPE } from '../constants/products';
import { MediaSchema } from './embeddings/media';
import { PricingSchema } from './embeddings/pricing';
import mongoosePaginate from 'mongoose-paginate-v2';
import { Media } from '../@types/media';
import { Pricing } from '../@types/pricing';

interface ISpecification {
    name: string;
    value: string;
}

export interface IProduct {
    categoryId: string;
    type: string;
    parentProductId?: string;
    groupingAttributes?: string[];
    title?: string;
    description?: string;
    media?: Media[];
    customizations?: Media[];
    priceDetails?: Pricing;
    isFeatured?: boolean;
    inventory: number;
    specifications?: ISpecification[];
    tax?: {
        taxType: string,
        taxValue: number,
    };
    perLayerPriceDetails?: Pricing;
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

const SpecificationSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    value: {
        type: String,
    },
});

const schema = new Schema({
    categoryId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.CATEGORIES,
        required: true
    },
    type: {
        type: String,
        enum: Object.values(PRODUCT_TYPE),
        required: true
    },
    parentProductId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.PRODUCTS,
    },
    groupingAttributes: {
        type: [{
            type: Schema.Types.ObjectId,
            // ref: MODELS.ATTRIBUTE_VALUES,
        }],
        required: function () {
            return this.parentProductId !== null && this.parentProductId !== undefined;
        },
    },


    title: {
        type: String,
        required: function () {
            return this.parentProductId === null || this.parentProductId === undefined;
        },
    },
    description: {
        type: String,
        required: function () {
            return this.parentProductId === null || this.parentProductId === undefined;
        },
    },
    specifications: {
        type: [SpecificationSchema],
        default: undefined,
    },
    media: [MediaSchema],
    customizations: [MediaSchema],
    priceDetails: {
        type: PricingSchema,
        required: function () {
            return this.parentProductId === null || this.parentProductId === undefined;
        },
    },
    perLayerPriceDetails: {
        type: PricingSchema,
        default: undefined,
    },
    isFeatured: {
        type: Boolean,
    },
    inventory: {
        type: Number,
        default: 0,
    },
    tax: {
        taxType: {
            type: String,
            enum: Object.values(TAX_TYPE),
        },
        taxValue: {
            type: Number,
            default: 0,
        },
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});

schema.plugin(mongoosePaginate);

export default model<IProduct, PaginateModel<IProduct>>(MODELS.PRODUCTS, schema);