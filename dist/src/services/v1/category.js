"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const categories_1 = __importDefault(require("../../models/categories"));
const common_1 = require("../../utils/common");
class CategoryService {
    async createCategory(name, description, media) {
        return await (new categories_1.default({
            name,
            description,
            media
        }).save());
    }
    async updateCategory(categoryId, options) {
        const categoryData = await categories_1.default.findOne({ _id: categoryId });
        if (!categoryData)
            throw new Error('Category not found');
        if (options.name)
            categoryData.name = options.name;
        if (options.description)
            categoryData.description = options.description;
        if (options.removeMedia)
            categoryData.media = categoryData.media?.map((media) => {
                if (options.removeMedia?.includes(String(media._id))) {
                    media.isDeleted = true;
                }
                return media;
            }) || [];
        if (options.addMedia)
            categoryData.media = [...(categoryData.media || []), ...(options.addMedia || [])];
        categoryData.media = (0, common_1.moveDeletedToBack)(categoryData.media);
        await categoryData.save();
    }
    async getCategories(skip = 0, limit = 15, search) {
        const categories = await categories_1.default.find({}).skip(skip).limit(limit).lean();
        return categories.map((category) => ({
            ...category,
            media: category.media.filter((media) => !media.isDeleted),
            ...(search ? { name: { $regex: search, $options: 'i' } } : {}),
        })) || [];
    }
}
exports.default = new CategoryService();
