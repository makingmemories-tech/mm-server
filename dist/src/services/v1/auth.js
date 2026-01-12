"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_1 = require("../../constants/user");
const users_1 = __importDefault(require("../../models/users"));
const bcrypt_1 = __importDefault(require("bcrypt"));
class AuthService {
    async createUser(email, password) {
        const hashedPassword = await bcrypt_1.default.hash(password, await bcrypt_1.default.genSalt());
        const user = await (new users_1.default({
            providerId: email,
            providerType: user_1.PROVIDER_TYPES.EMAIL,
            password: hashedPassword,
        })).save();
        return user;
    }
    async createSocialUser(email, providerType, isProviderVerified, avatarUrl, firebaseUid) {
        const user = await (new users_1.default({
            providerId: email,
            providerType: providerType,
            isProviderVerified,
            avatarUrl,
            firebaseUid,
        })).save();
        return user;
    }
    async getUserByEmailAndProviderType(email, providerType) {
        const user = await users_1.default.findOne({ providerId: email, providerType: providerType }).lean();
        if (!user)
            return null;
        return {
            _id: user?._id,
            email: user?.providerId,
            password: user?.password,
            isAdmin: user?.isAdmin,
            firebaseUid: user?.firebaseUid,
            avatarUrl: user?.avatarUrl,
            isProviderVerified: user?.isProviderVerified,
            providerType: user?.providerType,
        };
    }
    async getUserByEmail(email) {
        const user = await users_1.default.findOne({ providerId: email }).lean();
        if (!user)
            return null;
        return {
            _id: user?._id,
            email: user?.providerId,
            password: user?.password,
            isAdmin: user?.isAdmin,
            firebaseUid: user?.firebaseUid,
            avatarUrl: user?.avatarUrl,
            isProviderVerified: user?.isProviderVerified,
            providerType: user?.providerType,
        };
    }
    async getUserById(id) {
        const user = await users_1.default.findById(id).lean();
        if (!user)
            return null;
        return {
            _id: user?._id,
            email: user?.providerId,
            password: user?.password,
            isAdmin: user?.isAdmin,
            firebaseUid: user?.firebaseUid,
            providerType: user?.providerType,
            avatarUrl: user?.avatarUrl,
            isProviderVerified: user?.isProviderVerified,
        };
    }
    async getUsers(page, limit, filterQuery) {
        const response = await users_1.default.paginate((filterQuery || {}), {
            page,
            limit,
            lean: true,
        });
        return response;
    }
}
exports.default = new AuthService();
