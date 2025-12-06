"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cloudinary_1 = __importDefault(require("../../../services/v1/cloudinary"));
class AssetsController {
    async generateSignedUrl(req, res) {
        const response = await cloudinary_1.default.generatePOSTUrl();
        res.status(200).json({
            data: response,
        });
    }
}
exports.default = new AssetsController();
