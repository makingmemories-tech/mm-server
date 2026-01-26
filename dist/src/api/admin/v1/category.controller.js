"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const category_1 = __importDefault(require("../../../services/v1/category"));
const assets_1 = __importDefault(require("../../../utils/assets"));
const mongoose_1 = require("mongoose");
class CategoryController {
    async createCategory(req, res) {
        const { name, description, media: { url, dimensions, isThumbnail, } } = req.body || {};
        if (!url) {
            return res.status(400).json({
                message: 'Media URL is required',
            });
        }
        const asset = await assets_1.default.moveAssetToPermanent({
            url,
        });
        await category_1.default.createCategory(name, description, [{
                key: asset.key,
                url: asset.url,
                dimensions,
                isThumbnail,
            }]);
        res.status(200).json({
            message: 'Category created sucessfully',
        });
    }
    async updateCategory(req, res) {
        const categoryId = req.params?.categoryId;
        const { name, description, removeMedia, addMedia, } = req.body || {};
        if (!categoryId || !mongoose_1.Types.ObjectId.isValid(categoryId))
            return res.status(400).json({
                message: 'Invalid category ID',
            });
        if (addMedia) {
            for (const media of addMedia) {
                const asset = await assets_1.default.moveAssetToPermanent({
                    url: media.url,
                });
                media.key = asset.key;
                media.url = asset.url;
            }
        }
        await category_1.default.updateCategory(categoryId, {
            name,
            description,
            addMedia,
            removeMedia,
        });
        res.status(200).json({
            message: 'Category updated sucessfully',
        });
    }
    async getCategories(req, res) {
        let { limit = 15, page = 1, search = '', } = req.query || {};
        const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50)
            limit = 50;
        if (search && typeof search !== 'string') {
            return res.status(400).json({
                message: 'Invalid search',
            });
        }
        const response = await category_1.default.getCategories(skip, Number(limit) + 1, search);
        const hasMore = response.length > Number(limit);
        res.status(200).json({
            data: response.slice(0, Number(limit)),
            hasMore,
        });
    }
}
exports.default = new CategoryController();
