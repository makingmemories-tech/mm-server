"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const category_1 = __importDefault(require("../../../services/v1/category"));
class CategoryController {
    async getCategories(req, res) {
        let { limit = 15, page = 1, } = req.query || {};
        const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50)
            limit = 50;
        const response = await category_1.default.getCategories(skip, Number(limit) + 1);
        const hasMore = response.length > Number(limit);
        res.status(200).json({
            data: response.slice(0, Number(limit)),
            hasMore,
        });
    }
}
exports.default = new CategoryController();
