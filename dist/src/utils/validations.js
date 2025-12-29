"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaValidation = void 0;
const zod_1 = __importDefault(require("zod"));
const MediaValidation = zod_1.default.object({
    url: zod_1.default.string(),
    key: zod_1.default.string(),
    isThumbnail: zod_1.default.boolean().optional(),
    dimensions: zod_1.default.object({
        width: zod_1.default.number().optional(),
        height: zod_1.default.number().optional(),
    }).optional(),
});
exports.MediaValidation = MediaValidation;
