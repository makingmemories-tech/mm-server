"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserController {
    async getProfile(req, res) {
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
exports.default = new UserController();
