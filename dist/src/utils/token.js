"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyToken = exports.generateAccessToken = exports.generateAccessRefreshToken = exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = __importDefault(require("../config/env"));
const refresh_token_1 = __importDefault(require("../services/v1/refresh_token"));
const generateToken = ({ payload, options, }) => {
    let expiresIn = 1 * 60 * 60 * 1000;
    if (options?.expiresIn)
        expiresIn = options.expiresIn;
    if (!env_1.default.JWT_SECRET)
        throw new Error('JWT_SECRET is not set');
    return jsonwebtoken_1.default.sign(payload, env_1.default.JWT_SECRET, {
        expiresIn,
    });
};
exports.generateToken = generateToken;
const generateAccessRefreshToken = async (userId, payload) => {
    const expiresIn = 30 * 24 * 60 * 60 * 1000;
    const refreshToken = generateToken({
        payload,
        options: {
            expiresIn,
        },
    });
    const decoded = jsonwebtoken_1.default.decode(refreshToken);
    if (!decoded || typeof decoded === 'string' || !decoded.exp)
        throw new Error('Invalid refresh token');
    await refresh_token_1.default.createRefreshToken(userId, refreshToken, new Date(decoded.exp * 1000));
    return {
        accessToken: generateToken({
            payload,
            options: {
                expiresIn: 1 * 60 * 60 * 1000,
            },
        }),
        refreshToken,
    };
};
exports.generateAccessRefreshToken = generateAccessRefreshToken;
const generateAccessToken = (payload) => {
    return generateToken({
        payload,
        options: {
            expiresIn: 1 * 60 * 60 * 1000,
        },
    });
};
exports.generateAccessToken = generateAccessToken;
const verifyToken = (token) => {
    if (!env_1.default.JWT_SECRET)
        throw new Error('JWT_SECRET is not set');
    return jsonwebtoken_1.default.verify(token, env_1.default.JWT_SECRET);
};
exports.verifyToken = verifyToken;
