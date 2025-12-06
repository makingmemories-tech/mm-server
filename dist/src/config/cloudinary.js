"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cloudinary_1 = require("cloudinary");
const env_1 = __importDefault(require("./env"));
const cloud_name = env_1.default.CLOUDINARY_CLOUD_NAME;
const api_key = env_1.default.CLOUDINARY_API_KEY;
const api_secret = env_1.default.CLOUDINARY_API_SECRET;
cloudinary_1.v2.config({
    cloud_name,
    api_key,
    api_secret
});
exports.default = cloudinary_1.v2;
