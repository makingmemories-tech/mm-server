import { Request, Response } from "express";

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
}

export default new UserController();