import { Request, Response } from "express";
import AuthService from "../../../services/v1/auth";
import bcrypt from 'bcrypt';
import { LoginWithEmailValidation } from "../../web/v1/validations/auth";
import { generateAccessRefreshToken } from "../../../utils/token";
import { COOKIE_NAMES, REFRESH_TOKEN_COOKIE_OPTIONS } from "../../../constants/auth";
import RefreshTokenService from "../../../services/v1/refresh_token";

class AuthController {
    async loginWithEmail(req: Request, res: Response) {
        const validatedData = LoginWithEmailValidation.safeParse(req.body);
        if (!validatedData.success) {
            return res.status(400).json({
                message: validatedData.error.message,
            });
        }
        const { email, password } = validatedData.data;
        const user = await AuthService.getUserByEmail(email);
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
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({
                message: 'Either email or password is invalid',
            });
        }
        const {
            accessToken,
            refreshToken,
        } = await generateAccessRefreshToken(user._id?.toString(), {
            _id: user._id?.toString(),
            email: user.email,
            isAdmin: user.isAdmin,
        });
        res.cookie(COOKIE_NAMES.REFRESH_TOKEN, refreshToken, REFRESH_TOKEN_COOKIE_OPTIONS);
        res.status(200).json({
            message: 'Login successful',
            data: {
                accessToken,
            },
        });
    }

    async logout(req: Request, res: Response) {
        const { __rt: refreshToken } = req.cookies || {};
        const userId = req.user?._id;
        await RefreshTokenService.deleteRefreshToken(refreshToken, userId);
        res.clearCookie(COOKIE_NAMES.REFRESH_TOKEN);
        res.status(200).json({
            message: 'Logout successful',
        });
    }
}

export default new AuthController();