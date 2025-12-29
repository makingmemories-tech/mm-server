import { Request, Response } from "express";

import CategoryService from '../../../services/v1/category';

class CategoryController {
    async getCategories(req: Request, res: Response) {
        let {
            limit = 15,
            page = 1,
        } = req.query || {};

        const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50) limit = 50;

        const response = await CategoryService.getCategories(skip, Number(limit) + 1);
        const hasMore = response.length > Number(limit);
        
        res.status(200).json({
            data: response.slice(0, Number(limit)),
            hasMore,
        });
    }
}

export default new CategoryController();