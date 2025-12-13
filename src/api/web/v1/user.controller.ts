import { Request, Response } from "express";

class UserController {
    async getUser(req: Request, res: Response) {
        const user = req.user;
        res.status(200).json({
            message: 'User fetched successfully',
            data: {
                _id: user?._id,
                email: user?.email,
            },
        });
    }
}

export default new UserController();