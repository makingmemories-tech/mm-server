"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cloudinary_1 = __importDefault(require("../../../services/v1/cloudinary"));
class AssetsController {
    async generateSignedUrl(req, res) {
        const { folder, isTemporary = true } = req.body;
        if (!folder || typeof folder !== 'string') {
            return res.status(400).json({
                message: 'Folder is required and must be a string',
            });
        }
        if (isTemporary === undefined || typeof isTemporary !== 'boolean') {
            return res.status(400).json({
                message: 'Is temporary is required and must be a boolean',
            });
        }
        const response = await cloudinary_1.default.generatePOSTUrl(isTemporary, folder);
        res.status(200).json({
            data: response,
        });
    }
}
exports.default = new AssetsController();
