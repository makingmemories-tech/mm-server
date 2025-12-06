import { Schema } from 'mongoose';

export const PricingSchema = new Schema({
    price: {
        type: Number,
        required: true,
    },
    currencyCode: {
        type: String,
    },
    currencySymbol: {
        type: String,
    },
}, {
    _id: false,
});