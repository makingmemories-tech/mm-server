"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const auth_1 = __importDefault(require("../../../services/v1/auth"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const auth_2 = require("../../web/v1/validations/auth");
const token_1 = require("../../../utils/token");
const auth_3 = require("../../../constants/auth");
const refresh_token_1 = __importDefault(require("../../../services/v1/refresh_token"));
class AuthController {
    async loginWithEmail(req, res) {
        const validatedData = auth_2.LoginWithEmailValidation.safeParse(req.body);
        if (!validatedData.success) {
            return res.status(400).json({
                message: validatedData.error.message,
            });
        }
        const { email, password } = validatedData.data;
        const user = await auth_1.default.getUserByEmail(email);
        if (!user?.isAdmin) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        if (!user || !user._id) {
            return res.status(400).json({
                message: 'Either email or password is invalid',
            });
        }
        if (!user.password) {
            return res.status(400).json({
                message: 'User invalid',
            });
        }
        const isPasswordValid = await bcrypt_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({
                message: 'Either email or password is invalid',
            });
        }
        const { accessToken, refreshToken, } = await (0, token_1.generateAccessRefreshToken)(user._id?.toString(), {
            _id: user._id?.toString(),
            email: user.email,
            isAdmin: user.isAdmin,
        });
        res.cookie(auth_3.COOKIE_NAMES.REFRESH_TOKEN, refreshToken, auth_3.REFRESH_TOKEN_COOKIE_OPTIONS);
        res.status(200).json({
            message: 'Login successful',
            data: {
                accessToken,
            },
        });
    }
    async logout(req, res) {
        const { __rt: refreshToken } = req.cookies || {};
        const userId = req.user?._id;
        await refresh_token_1.default.deleteRefreshToken(refreshToken, userId);
        res.clearCookie(auth_3.COOKIE_NAMES.REFRESH_TOKEN);
        res.status(200).json({
            message: 'Logout successful',
        });
    }
}
exports.default = new AuthController();
