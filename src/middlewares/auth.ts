import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/token";
import AuthService from "../services/v1/auth";
import { JsonWebTokenError } from "jsonwebtoken";

const validateAccessToken = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        const token = authHeader.split(' ')[1];
        const payload = verifyToken(token);
        if (!payload || typeof payload === 'string' || !payload?._id) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        const user = await AuthService.getUserById(payload?._id);
        req.user = user;
        next();
    } catch (error) {
        if (error instanceof JsonWebTokenError) {
            return res.status(403).json({
                errorCode: 'INVALID_TOKEN',
                message: 'Invalid token',
            });
        }
        return res.status(500).json({
            message: 'Internal server error',
        });
    }
}

const verifyAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = req.user;
        if (!user || !user.isAdmin) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        next();
    } catch {
        return res.status(500).json({
            message: 'Internal server error',
        });
    }
}

export {
    validateAccessToken,
    verifyAdmin,
}