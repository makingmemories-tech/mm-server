import { model, Schema } from 'mongoose';
import { MODELS } from '../constants/models';
import { PRODUCT_TYPE } from '../constants/products';
import { MediaSchema } from './embeddings/media';
import { PricingSchema } from './embeddings/pricing';

const schema = new Schema({
    categoryId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.CATEGORIES,
        required: true,
    },
    type: {
        type: String,
        enum: Object.values(PRODUCT_TYPE),
        required: true,
    },
    parentProductId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.PRODUCTS,
    },
    groupingAttributes: {
        type: [{
            type: Schema.Types.ObjectId,
            ref: MODELS.ATTRIBUTE_VALUES,
            required: function () {
                return this.parentProductId !== null && this.parentProductId !== undefined;
            },
        }],
        default: undefined,
    },


    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    media: [MediaSchema],
    customizations: [MediaSchema],
    priceDetails: {
        type: PricingSchema,
        required: true,
    },
}, {
    timestamps: true,
});

export default model(MODELS.PRODUCTS, schema);