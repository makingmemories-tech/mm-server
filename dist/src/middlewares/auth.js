"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyAdmin = exports.validateAccessToken = void 0;
const token_1 = require("../utils/token");
const auth_1 = __importDefault(require("../services/v1/auth"));
const jsonwebtoken_1 = require("jsonwebtoken");
const validateAccessToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        const token = authHeader.split(' ')[1];
        const payload = (0, token_1.verifyToken)(token);
        if (!payload || typeof payload === 'string' || !payload?._id) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        const user = await auth_1.default.getUserById(payload?._id);
        req.user = user;
        next();
    }
    catch (error) {
        if (error instanceof jsonwebtoken_1.JsonWebTokenError) {
            return res.status(403).json({
                errorCode: 'INVALID_TOKEN',
                message: 'Invalid token',
            });
        }
        return res.status(500).json({
            message: 'Internal server error',
        });
    }
};
exports.validateAccessToken = validateAccessToken;
const verifyAdmin = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user || !user.isAdmin) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        next();
    }
    catch {
        return res.status(500).json({
            message: 'Internal server error',
        });
    }
};
exports.verifyAdmin = verifyAdmin;
