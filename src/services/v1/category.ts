import { Types } from "mongoose";
import { Media } from "../../@types/media";
import Categories from "../../models/categories";

class CategoryService {
    async createCategory(name: string, description: string, media: Media[]) {
        return await (new Categories({
            name,
            description,
            media
        }).save());
    }

    async updateCategory(categoryId: string, options: {
        name?: string;
        description?: string;
        removeMedia?: string[];
        addMedia?: Media[];
    }) {
        const updatedItems: {
            name?: string;
            description?: string;
            removeMedia?: string[];
            addMedia?: Media[];
        } = {};
        if (options.name) updatedItems.name = options.name;
        if (options.description) updatedItems.description = options.description;
        const updatedRemoveMedia = options.removeMedia?.map((value) => new Types.ObjectId(value)) || [];  
        const updatedAddMedia = options.addMedia?.map((value) => ({
            ...value,
            _id: new Types.ObjectId(),
        })) || [];

        return await Categories.updateOne(
            { _id: categoryId },
            [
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
            ]
        );
    }

    async getCategories(skip = 0, limit = 15) {
        return await Categories.find({}).skip(skip).limit(limit).lean();
    }
}

export default new CategoryService();