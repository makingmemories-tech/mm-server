"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateOrUpdateDesignValidation = void 0;
const zod_1 = __importDefault(require("zod"));
const validations_1 = require("../../../../utils/validations");
const CreateOrUpdateDesignValidation = zod_1.default.object({
    layers: zod_1.default.array(zod_1.default.any()).optional().default([]),
    thumbnails: zod_1.default.array(validations_1.MediaValidation).optional().default([]),
});
exports.CreateOrUpdateDesignValidation = CreateOrUpdateDesignValidation;
