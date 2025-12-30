"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAddressValidation = exports.AddAddressValidation = void 0;
const zod_1 = __importDefault(require("zod"));
const AddAddressValidation = zod_1.default.object({
    name: zod_1.default.string().min(1),
    phoneNumber: zod_1.default.object({
        code: zod_1.default.string().min(1),
        digits: zod_1.default.string().min(1),
    }),
    country: zod_1.default.string().min(1),
    state: zod_1.default.string().min(1),
    city: zod_1.default.string().min(1),
    address: zod_1.default.string().min(1),
    pincode: zod_1.default.string().min(1),
    isDefault: zod_1.default.boolean().optional(),
});
exports.AddAddressValidation = AddAddressValidation;
const UpdateAddressValidation = zod_1.default.object({
    name: zod_1.default.string().min(1).optional(),
    phoneNumber: zod_1.default.object({
        code: zod_1.default.string().min(1),
        digits: zod_1.default.string().min(1),
    }).optional(),
    country: zod_1.default.string().min(1).optional(),
    state: zod_1.default.string().min(1).optional(),
    city: zod_1.default.string().min(1).optional(),
    address: zod_1.default.string().min(1).optional(),
    pincode: zod_1.default.string().min(1).optional(),
});
exports.UpdateAddressValidation = UpdateAddressValidation;
