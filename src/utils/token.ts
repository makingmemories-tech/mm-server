import jwt from 'jsonwebtoken';
import Env from '../config/env';
import RefreshTokenService from '../services/v1/refresh_token';

const generateToken = ({
    payload,
    options,
}: {
    payload: any;   // eslint-disable-line @typescript-eslint/no-explicit-any
    options: {
        expiresIn?: number;
    }
}) => {
    let expiresIn = 1 * 60 * 60 * 1000;
    if (options?.expiresIn) expiresIn = options.expiresIn;
    if (!Env.JWT_SECRET) throw new Error('JWT_SECRET is not set');
    return jwt.sign(payload, Env.JWT_SECRET, {
        expiresIn,
    });
}

const generateAccessRefreshToken = async (userId: string, payload: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
    const expiresIn = 30 * 24 * 60 * 60 * 1000;
    const refreshToken = generateToken({
        payload,
        options: {
            expiresIn,
        },
    });
    const decoded = jwt.decode(refreshToken);
    if (!decoded || typeof decoded === 'string' || !decoded.exp) throw new Error('Invalid refresh token');
    await RefreshTokenService.createRefreshToken(userId, refreshToken, new Date(decoded.exp * 1000));

    return {
        accessToken: generateToken({
            payload,
            options: {
                expiresIn: 1 * 60 * 60 * 1000,
            },
        }),
        refreshToken,
    };
}

const generateAccessToken = (payload: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
    return generateToken({
        payload,
        options: {
            expiresIn: 1 * 60 * 60 * 1000,
        },
    });
}

const verifyToken = (token: string) => {
    if (!Env.JWT_SECRET) throw new Error('JWT_SECRET is not set');
    return jwt.verify(token, Env.JWT_SECRET);
}

export {
    generateToken,
    generateAccessRefreshToken,
    generateAccessToken,
    verifyToken,
}