"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAttributeValidation = exports.CreateAttributeValidation = void 0;
const mongoose_1 = require("mongoose");
const zod_1 = __importDefault(require("zod"));
const validations_1 = require("../../../../utils/validations");
const AttributeOptionValidation = zod_1.default.union([
    zod_1.default.object({
        value: zod_1.default.string().min(1),
    }),
    zod_1.default.object({
        color: zod_1.default.string().min(1),
    }),
    zod_1.default.object({
        media: validations_1.MediaValidation,
    }),
]);
const CreateAttributeValidation = zod_1.default.object({
    productId: zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid product ID',
    }),
    name: zod_1.default.string(),
    description: zod_1.default.string().optional(),
    options: zod_1.default.array(AttributeOptionValidation),
    priority: zod_1.default.number(),
});
exports.CreateAttributeValidation = CreateAttributeValidation;
const UpdateAttributeValidation = zod_1.default.object({
    name: zod_1.default.string().optional(),
    description: zod_1.default.string().optional(),
    addOptions: zod_1.default.array(AttributeOptionValidation).optional(),
    removeOptions: zod_1.default.array(zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid option ID',
    })).optional(),
    priority: zod_1.default.number().optional(),
});
exports.UpdateAttributeValidation = UpdateAttributeValidation;
