import { Request, Response } from "express";

import CategoryService from '../../../services/v1/category';
import AssetsUtils from "../../../utils/assets";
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
            }
        } = req.body || {};

        if (!url) {
            return res.status(400).json({
                message: 'Media URL is required',
            });
        }

        const asset = await AssetsUtils.moveAssetToPermanent({
            url,
        });

        await CategoryService.createCategory(
            name,
            description,
            [{
                key: asset.key,
                url: asset.url,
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

        if (addMedia) {
            for (const media of addMedia) {
                const asset = await AssetsUtils.moveAssetToPermanent({
                    url: media.url,
                });
                media.key = asset.key;
                media.url = asset.url;
            }
        }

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
            search = '',
        } = req.query || {};

        const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50) limit = 50;
        if (search && typeof search !== 'string') {
            return res.status(400).json({
                message: 'Invalid search',
            });
        }

        const response = await CategoryService.getCategories(skip, Number(limit) + 1, search);
        const hasMore = response.length > Number(limit);
        
        res.status(200).json({
            data: response.slice(0, Number(limit)),
            hasMore,
        });
    }
}

export default new CategoryController();