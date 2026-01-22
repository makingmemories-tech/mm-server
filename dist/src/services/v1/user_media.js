"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_media_1 = __importDefault(require("../../models/user_media"));
class UserMediaService {
    async createMedia(userId, payload) {
        const media = new user_media_1.default({
            userId,
            url: payload.url,
            key: payload.key,
            name: payload.name,
            dimensions: payload.dimensions,
        });
        return await media.save();
    }
    async getMediasByUserId(userId, options) {
        const { page = 1, limit = 20 } = options;
        return await user_media_1.default.paginate({
            userId,
        }, {
            page,
            limit,
        });
    }
    async deleteMedia(userId, mediaId) {
        return await user_media_1.default.deleteOne({
            _id: mediaId,
            userId,
        });
    }
    async getMediaById(userId, mediaId) {
        return await user_media_1.default.findOne({
            _id: mediaId,
            userId,
        }).lean();
    }
}
exports.default = new UserMediaService();
