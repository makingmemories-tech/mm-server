"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fonts_1 = __importDefault(require("../../../services/v1/fonts"));
class FontsController {
    async getPaginatedFonts(req, res) {
        let { page = 1, limit = 10, search, } = req.query || {};
        if (Number(limit) > 50)
            limit = 50;
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (isNaN(pageNumber) || isNaN(limitNumber)) {
            return res.status(400).json({
                message: 'Invalid page or limit',
            });
        }
        if (search && typeof search !== 'string') {
            return res.status(400).json({
                message: 'Invalid search',
            });
        }
        const response = await fonts_1.default.getPaginatedFonts(pageNumber, limitNumber, (search) ? {
            family: {
                $regex: search,
                $options: 'i',
            }
        } : undefined);
        res.status(200).json({
            data: response?.data,
            pagination: response?.paginator,
        });
    }
}
exports.default = new FontsController();
