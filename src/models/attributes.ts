import { model, Schema } from 'mongoose';
import { MODELS } from '../constants/models';
import { MediaSchema } from './embeddings/media';

const AttributeOptionSchema = new Schema({
    value: String,
    color: String,
    media: MediaSchema,
}, {
    _id: true,
});

const schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    // type: {
    //     type: String,
    //     required: true,
    // },
    productId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.PRODUCTS,
        required: true,
    },
    options: {
        type: [AttributeOptionSchema],
        default: undefined,
    },
    priority: {
        type: Number,
        required: true,
    }
});

schema.index({ productId: 1, priority: 1 }, { unique: true });

export default model(MODELS.ATTRIBUTES, schema);