"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const env_1 = __importDefault(require("../../config/env"));
const cloudinary_1 = __importDefault(require("../../config/cloudinary"));
const cloudinary_2 = require("../../constants/cloudinary");
const cloud_name = env_1.default.CLOUDINARY_CLOUD_NAME;
const api_key = env_1.default.CLOUDINARY_API_KEY;
const api_secret = env_1.default.CLOUDINARY_API_SECRET || '';
class CloudinaryService {
    async generatePOSTUrl() {
        const timestamp = Math.round(new Date().getTime() / 1000);
        const signature = cloudinary_1.default.utils.api_sign_request({
            timestamp,
            folder: cloudinary_2.CLOUDINARY_FOLDERS.CATEGORIES,
        }, api_secret);
        return {
            signature: signature,
            apiKey: api_key,
            cloudName: cloud_name,
            timestamp: timestamp,
            folder: cloudinary_2.CLOUDINARY_FOLDERS.CATEGORIES,
        };
    }
    async deleteImage(mediaId) {
        return cloudinary_1.default.uploader.destroy(mediaId);
    }
    async deleteImages(mediaIds) {
        return cloudinary_1.default.api.delete_all_resources({
            public_ids: mediaIds
        });
    }
}
exports.default = new CloudinaryService();
