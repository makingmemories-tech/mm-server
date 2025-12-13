"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const refresh_token_1 = __importDefault(require("../../models/refresh_token"));
class RefreshTokenService {
    async validateRefreshToken(token, userId) {
        const refreshToken = await refresh_token_1.default.findOne({ token, userId });
        if (!refreshToken) {
            return false;
        }
        return true;
    }
    async createRefreshToken(userId, token, expiresAt) {
        return await refresh_token_1.default.create({ userId, token, expiresAt });
    }
}
exports.default = new RefreshTokenService();
