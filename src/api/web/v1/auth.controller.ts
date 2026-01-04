import { Request, Response } from "express";
import AuthService from "../../../services/v1/auth";
import bcrypt from 'bcrypt';
import { LoginWithEmailValidation, SignupWithEmailValidation } from "./validations/auth";
import { generateAccessRefreshToken, generateAccessToken, verifyToken } from "../../../utils/token";
import { COOKIE_NAMES, REFRESH_TOKEN_COOKIE_OPTIONS } from "../../../constants/auth";
import RefreshTokenService from "../../../services/v1/refresh_token";
import FirebaseService from "../../../services/v1/firebase";
import { PROVIDER_TYPES } from "../../../constants/user";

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

        if (user.providerType !== PROVIDER_TYPES.EMAIL) {
            return res.status(400).json({
                message: 'User is not an email user',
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

    async socialLogin(req: Request, res: Response) {
        const { idToken: token } = req.body;
        if (!token) {
            return res.status(400).json({
                message: 'Token is required',
            });
        }
        const payload = await FirebaseService.verifyIdToken(token);
        if (!payload) {
            return res.status(400).json({
                message: 'Invalid token',
            });
        }
        const user = await FirebaseService.getUserByUid(payload.uid);
        if (!user) {
            return res.status(400).json({
                message: 'User not found',
            });
        }

        const email = user.email || user?.providerData[0]?.email;
        if (!email) {
            return res.status(400).json({
                message: 'Email not found',
            });
        }
        const providerData = user?.providerData[0];
        const providerId = providerData?.providerId;
        const providerType = providerId === 'google.com' ? PROVIDER_TYPES.GOOGLE : null;

        const existingUser = await AuthService.getUserByEmail(email);
        let finalUser = existingUser;

        if (!providerId) {
            return res.status(400).json({
                message: 'Provider ID not found',
            });
        }

        if (!providerType) {
            return res.status(400).json({
                message: 'Provider not supported',
            });
        }

        if (!existingUser) {
            const newUser = await AuthService.createSocialUser(email, providerType, user.emailVerified, providerData?.photoURL ? {
                url: providerData?.photoURL,
            } : undefined, user.uid);

            if (!newUser._id) {
                return res.status(400).json({
                    message: 'Something went wrong',
                });
            }

            finalUser = {
                _id: newUser._id,
                email: newUser.providerId,
                password: newUser.password,
                isAdmin: newUser.isAdmin,
                firebaseUid: newUser.firebaseUid,
                avatarUrl: newUser.avatarUrl,
                isProviderVerified: newUser.isProviderVerified,
                providerType: newUser.providerType,
            };
        } else {
            if (existingUser.providerType !== providerType) {
                return res.status(400).json({
                    message: 'User already exists with a different provider',
                });
            }
        }

        if (!finalUser || !finalUser._id) {
            return res.status(400).json({
                message: 'Something went wrong',
            });
        }

        const {
            accessToken,
            refreshToken,
        } = await generateAccessRefreshToken(finalUser._id?.toString(), {
            _id: finalUser._id?.toString(),
            email: finalUser.email,
            isAdmin: finalUser.isAdmin,
        });

        res.cookie(COOKIE_NAMES.REFRESH_TOKEN, refreshToken, REFRESH_TOKEN_COOKIE_OPTIONS);
        res.status(200).json({
            message: 'Social login successful',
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