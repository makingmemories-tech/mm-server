"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cloudinary_1 = __importDefault(require("../config/cloudinary"));
const cloudinary_2 = require("../constants/cloudinary");
class AssetsUtils {
    async moveAssetToPermanent(media) {
        const { url: temporaryUrl } = media;
        if (!temporaryUrl) {
            throw new Error("Invalid media");
        }
        const result = await cloudinary_1.default.uploader.upload(temporaryUrl, {
            folder: cloudinary_2.CLOUDINARY_FOLDERS.PERMANENT,
        });
        return {
            url: result.secure_url,
            key: result.public_id,
        };
    }
}
exports.default = new AssetsUtils();
