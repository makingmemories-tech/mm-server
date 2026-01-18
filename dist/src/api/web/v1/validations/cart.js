"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCartItemValidation = exports.AddToCartValidation = void 0;
const mongoose_1 = require("mongoose");
const zod_1 = __importDefault(require("zod"));
const AddToCartValidation = zod_1.default.object({
    productId: zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid product ID',
    }),
    designId: zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid design ID',
    }),
    quantity: zod_1.default.number().min(1),
});
exports.AddToCartValidation = AddToCartValidation;
const UpdateCartItemValidation = zod_1.default.object({
    quantity: zod_1.default.number().min(1).optional(),
});
exports.UpdateCartItemValidation = UpdateCartItemValidation;
