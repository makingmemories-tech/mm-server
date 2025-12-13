import { Request, Response } from "express";
import AuthService from "../../../services/v1/auth";
import bcrypt from 'bcrypt';
import { LoginWithEmailValidation, SignupWithEmailValidation } from "./validations/auth";
import { generateAccessRefreshToken, generateAccessToken, verifyToken } from "../../../utils/token";
import { COOKIE_NAMES, REFRESH_TOKEN_COOKIE_OPTIONS } from "../../../constants/auth";
import RefreshTokenService from "../../../services/v1/refresh_token";

class AuthController {
    async signupWithEmail(req: Request, res: Response) {
        const validatedData = SignupWithEmailValidation.safeParse(req.body);
        if (!validatedData.success) {
            return res.status(400).json({
                message: validatedData.error.message,
            });
        }
        const { email, password } = validatedData.data;
        const user = await AuthService.createUser(email, password);
        if (!user._id) {
            return res.status(400).json({
                message: 'Something went wrong',
            });
        }
        const {
            accessToken,
            refreshToken,
        } = await generateAccessRefreshToken(user._id?.toString(), {
            _id: user._id?.toString(),
            email: user.providerId,
            isAdmin: user.isAdmin,
        });
        res.cookie(COOKIE_NAMES.REFRESH_TOKEN, refreshToken, REFRESH_TOKEN_COOKIE_OPTIONS);
        res.status(200).json({
            message: 'User created successfully',
            data: {
                accessToken,
            },
        });
    }

    async loginWithEmail(req: Request, res: Response) {
        const validatedData = LoginWithEmailValidation.safeParse(req.body);
        if (!validatedData.success) {
            return res.status(400).json({
                message: validatedData.error.message,
            });
        }
        const { email, password } = validatedData.data;
        const user = await AuthService.getUserByEmail(email);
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

    async refreshAccessToken(req: Request, res: Response) {
        const { __rt: refreshToken } = req.cookies || {};
        if (!refreshToken) {
            return res.status(400).json({
                message: 'Refresh token is required',
            });
        }
        const payload = verifyToken(refreshToken);
        if (!payload  || typeof payload === 'string' || !payload?._id) {
            return res.status(400).json({
                message: 'Invalid refresh token',
            });
        }

        const { _id } = payload;
        const user = await AuthService.getUserById(_id);
        if (!user || !user._id) {
            return res.status(400).json({
                message: 'User not found',
            });
        }

        const isRefreshTokenValid = await RefreshTokenService.validateRefreshToken(refreshToken, user._id?.toString());
        if (!isRefreshTokenValid) {
            return res.status(400).json({
                message: 'Invalid refresh token',
            });
        }

        const accessToken = generateAccessToken({
            _id: user._id?.toString(),
            email: user.email,
            isAdmin: user.isAdmin,
        });

        res.status(200).json({
            message: 'Access token refreshed successfully',
            data: {
                accessToken,
            },
        });
    }
}

export default new AuthController();