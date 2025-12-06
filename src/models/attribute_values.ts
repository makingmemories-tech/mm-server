import { model, Schema } from 'mongoose';
import { MediaSchema } from './embeddings/media';
import { MODELS } from '../constants/models';

const schema = new Schema({
    productId: {
        type: Schema.Types.ObjectId,
        required: true,
    },
    attributeId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.ATTRIBUTES,
        required: true,
    },
    value: {
        type: String,
    },
    color: {
        type: String,
    },
    media: {
        type: MediaSchema,
    },
}, {
    timestamps: true,
});

export default model(MODELS.ATTRIBUTE_VALUES, schema);