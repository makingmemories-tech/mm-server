"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cloudinary_1 = __importDefault(require("../../../services/v1/cloudinary"));
const mongoose_1 = require("mongoose");
class AssetsController {
    async generateTemporaryUploadUrl(req, res) {
        const userId = req.user?._id;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Invalid user',
            });
        }
        const response = await cloudinary_1.default.generatePOSTUrl(true, String(userId));
        res.status(200).json({
            data: response,
        });
    }
}
exports.default = new AssetsController();
