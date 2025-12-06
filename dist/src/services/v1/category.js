"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const categories_1 = __importDefault(require("../../models/categories"));
class CategoryService {
    async createCategory(name, description, media) {
        return await (new categories_1.default({
            name,
            description,
            media
        }).save());
    }
    async updateCategory(categoryId, options) {
        const updatedItems = {};
        if (options.name)
            updatedItems.name = options.name;
        if (options.description)
            updatedItems.description = options.description;
        const updatedRemoveMedia = options.removeMedia?.map((value) => new mongoose_1.Types.ObjectId(value)) || [];
        const updatedAddMedia = options.addMedia?.map((value) => ({
            ...value,
            _id: new mongoose_1.Types.ObjectId(),
        })) || [];
        return await categories_1.default.updateOne({ _id: categoryId }, [
            {
                $set: {
                    ...updatedItems,
                    media: {
                        $concatArrays: [
                            {
                                $filter: {
                                    input: "$media",
                                    as: "m",
                                    cond: { $not: { $in: ["$$m._id", updatedRemoveMedia] } }
                                }
                            },
                            updatedAddMedia,
                        ]
                    }
                }
            }
        ]);
    }
    async getCategories(skip = 0, limit = 15) {
        return await categories_1.default.find({}).skip(skip).limit(limit).lean();
    }
}
exports.default = new CategoryService();
