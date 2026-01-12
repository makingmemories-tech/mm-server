"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const auth_1 = __importDefault(require("../../../services/v1/auth"));
class UserController {
    async getProfile(req, res) {
        const user = req.user;
        res.status(200).json({
            message: 'Profile fetched successfully',
            data: {
                _id: user?._id,
                email: user?.email,
                isAdmin: user?.isAdmin,
            },
        });
    }
    async getUsers(req, res) {
        const { page, limit } = req.query || {};
        const { email, userId, } = req.body || {};
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (isNaN(pageNumber) || isNaN(limitNumber)) {
            return res.status(400).json({
                message: 'Invalid page or limit',
            });
        }
        const response = await auth_1.default.getUsers(pageNumber, limitNumber, {
            ...(email ? { providerId: email } : {}),
            ...(userId ? { _id: userId } : {}),
        });
        res.status(200).json({
            message: 'Users fetched successfully',
            data: response?.data,
            pagination: response?.paginator,
        });
    }
}
exports.default = new UserController();
