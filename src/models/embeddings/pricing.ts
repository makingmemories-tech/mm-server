import { Schema } from 'mongoose';

export const PricingSchema = new Schema({
    price: {
        type: Number,
        required: true,
    },
    currencyCode: {
        type: String,
    },
    currency: {
        type: String,
    },
}, {
    _id: false,
});