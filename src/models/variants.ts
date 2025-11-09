import { model, Schema } from 'mongoose';
import { MediaSchema } from './embeddings/media';
import { MODELS } from '../constants/models';
import { AttributeSchema } from './embeddings/attributes';

const schema = new Schema({
    productId: {
        type: Schema.Types.ObjectId,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    attribute: AttributeSchema,
    media: [MediaSchema],
}, {
    timestamps: true,
});

export default model(MODELS.VARIANTS, schema);