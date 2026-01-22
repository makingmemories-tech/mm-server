"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const user_media_1 = require("./validations/user_media");
const user_media_2 = __importDefault(require("../../../services/v1/user_media"));
const assets_1 = __importDefault(require("../../../utils/assets"));
const cloudinary_1 = __importDefault(require("../../../services/v1/cloudinary"));
class UserMediaController {
    async createMedia(req, res) {
        const userId = req.user?._id;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }
        const validate = user_media_1.CreateUserMediaValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: "Invalid request body",
                errors: validate.error.issues,
            });
        }
        const { url, name, dimensions, } = validate.data;
        const asset = await assets_1.default.moveAssetToPermanent({
            url,
        });
        const media = await user_media_2.default.createMedia(userId, {
            url: asset.url,
            key: asset.key,
            name,
            dimensions,
        });
        res.status(201).json({
            message: "Media saved successfully",
            data: media,
        });
    }
    async getMedia(req, res) {
        const userId = req.user?._id;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }
        const validate = user_media_1.GetUserMediaQueryValidation.safeParse(req.query);
        if (!validate.success) {
            return res.status(400).json({
                message: "Invalid query parameters",
                errors: validate.error.issues,
            });
        }
        const result = await user_media_2.default.getMediasByUserId(userId, validate.data);
        res.status(200).json({
            message: "Medias retrieved successfully",
            data: result?.data,
            pagination: result?.paginator,
        });
    }
    async deleteMedia(req, res) {
        const userId = req.user?._id;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }
        const { id } = req.params || {};
        if (!id || !mongoose_1.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid media ID",
            });
        }
        const mediaDoc = await user_media_2.default.getMediaById(userId, id);
        if (!mediaDoc) {
            return res.status(404).json({
                message: "Media not found",
            });
        }
        if (mediaDoc.key)
            await cloudinary_1.default.deleteImage(mediaDoc.key);
        await user_media_2.default.deleteMedia(userId, id);
        res.status(200).json({
            message: "Media deleted successfully",
        });
    }
}
exports.default = new UserMediaController();
