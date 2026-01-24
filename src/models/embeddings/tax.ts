import { Schema } from "mongoose";
import { TAX_TYPE } from "../../constants/products";

export const TaxSchema = new Schema({
    taxType: {
        type: String,
        enum: Object.values(TAX_TYPE),
    },
    taxValue: {
        type: Number,
        default: 0,
    },
});