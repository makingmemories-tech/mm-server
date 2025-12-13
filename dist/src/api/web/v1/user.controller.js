"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserController {
    async getUser(req, res) {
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
exports.default = new UserController();
