import { Request, Response } from "express";
import UserService from "../../../services/v1/auth";

class UserController {
    async getProfile(req: Request, res: Response) {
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

    async getUsers(req: Request, res: Response) {
        const { page, limit } = req.query || {};
        const {
            email,
            userId,
        } = req.body || {};
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (isNaN(pageNumber) || isNaN(limitNumber)) {
            return res.status(400).json({
                message: 'Invalid page or limit',
            });
        }
        const response = await UserService.getUsers(pageNumber, limitNumber, {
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

export default new UserController();