import { Request, Response } from "express";

import CategoryService from '../../../services/v1/category';
import { Types } from "mongoose";

class CategoryController {
    async createCategory(req: Request, res: Response) {
        const {
            name,
            description,
            media: {
                url,
                dimensions,
                isThumbnail,
                key,
            }
        } = req.body || {};

        await CategoryService.createCategory(
            name,
            description,
            [{
                key,
                url,
                dimensions,
                isThumbnail,
            }],
        );

        res.status(200).json({
            message: 'Category created sucessfully',
        });
    }

    async updateCategory(req: Request, res: Response) {
        const categoryId = req.params?.categoryId;
        const {
            name,
            description,
            removeMedia,
            addMedia,
        } = req.body || {};

        if (!categoryId || !Types.ObjectId.isValid(categoryId)) return res.status(400).json({
            message: 'Invalid category ID',
        });

        await CategoryService.updateCategory(
            categoryId,
            {
                name,
                description,
                addMedia,
                removeMedia,
            }
        );

        res.status(200).json({
            message: 'Category updated sucessfully',
        });
    }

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