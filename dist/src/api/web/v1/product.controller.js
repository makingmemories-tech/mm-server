"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = __importDefault(require("../../../services/v1/product"));
class ProductController {
    async getProducts(req, res) {
        const { page = 1, limit = 10 } = req.query || {};
        const result = await product_1.default.getPaginatedProducts(Number(page), Number(limit));
        res.status(200).json({
            products: result?.data,
            pagination: result?.paginator,
        });
    }
    async getProductDetails(req, res) {
        const { productId } = req.params || {};
        const result = await product_1.default.getProductDetails(productId);
        res.status(200).json({
            product: result,
        });
    }
}
exports.default = new ProductController();
