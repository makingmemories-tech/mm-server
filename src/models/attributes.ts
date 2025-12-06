import { model, Schema } from 'mongoose';
import { MODELS } from '../constants/models';

const schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    type: {
        type: String,
        required: true,
    },
    productId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.PRODUCTS,
        required: true,
    },
});

export default model(MODELS.ATTRIBUTES, schema);