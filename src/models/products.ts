import { model, Schema } from 'mongoose';
import { MODELS } from '../constants/models';
import { PRODUCT_TYPE } from '../constants/products';
import { MediaSchema } from './embeddings/media';
import { PricingSchema } from './embeddings/pricing';

const schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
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
    media: [MediaSchema],
    priceDetails: {
        type: PricingSchema,
        required: true,
    },
}, {
    timestamps: true,
});

export default model(MODELS.PRODUCTS, schema);