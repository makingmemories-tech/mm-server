"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxSchema = void 0;
const mongoose_1 = require("mongoose");
const products_1 = require("../../constants/products");
exports.TaxSchema = new mongoose_1.Schema({
    taxType: {
        type: String,
        enum: Object.values(products_1.TAX_TYPE),
    },
    taxValue: {
        type: Number,
        default: 0,
    },
});
