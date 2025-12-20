import { Request, Response } from "express";
import ProductService from "../../../services/v1/product";

class ProductController {
    async getProducts(req: Request, res: Response) {
        const { page = 1, limit = 10 } = req.query || {};
        const result = await ProductService.getPaginatedProducts(Number(page), Number(limit));
        res.status(200).json({
            products: result?.data,
            pagination: result?.paginator,
        });
    }

    async getProductDetails(req: Request, res: Response) {
        const { productId } = req.params || {};
        const result = await ProductService.getProductDetails(productId);
        res.status(200).json({
            product: result,
        });
    }
}

export default new ProductController();