"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCartItemValidation = exports.AddToCartValidation = void 0;
const mongoose_1 = require("mongoose");
const zod_1 = __importDefault(require("zod"));
const validations_1 = require("../../../../utils/validations");
const AddToCartValidation = zod_1.default.object({
    productId: zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid product ID',
    }),
    quantity: zod_1.default.number().min(1),
    customizedMedia: zod_1.default.array(validations_1.MediaValidation).optional(),
});
exports.AddToCartValidation = AddToCartValidation;
const UpdateCartItemValidation = zod_1.default.object({
    quantity: zod_1.default.number().min(1).optional(),
    addCustomizedMedia: zod_1.default.array(validations_1.MediaValidation).optional(),
    removeCustomizedMedia: zod_1.default.array(zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid media ID',
    })).optional(),
});
exports.UpdateCartItemValidation = UpdateCartItemValidation;
