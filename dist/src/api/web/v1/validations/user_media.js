"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetUserMediaQueryValidation = exports.CreateUserMediaValidation = void 0;
const zod_1 = __importDefault(require("zod"));
const CreateUserMediaValidation = zod_1.default.object({
    url: zod_1.default.string(),
    name: zod_1.default.string().min(1),
    dimensions: zod_1.default.object({
        width: zod_1.default.number().optional(),
        height: zod_1.default.number().optional(),
    }).optional(),
});
exports.CreateUserMediaValidation = CreateUserMediaValidation;
const GetUserMediaQueryValidation = zod_1.default.object({
    page: zod_1.default.string().optional().transform((val) => parseInt(val || "1", 10)),
    limit: zod_1.default.string().optional().transform((val) => Math.min(parseInt(val || "20", 10), 50)),
});
exports.GetUserMediaQueryValidation = GetUserMediaQueryValidation;
