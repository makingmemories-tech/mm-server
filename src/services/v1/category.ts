import { Media } from "../../@types/media";
import Categories from "../../models/categories";
import { moveDeletedToBack } from "../../utils/common";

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
        const categoryData = await Categories.findOne({ _id: categoryId });
        if (!categoryData) throw new Error('Category not found');
        if (options.name) categoryData.name = options.name;
        if (options.description) categoryData.description = options.description;
        if (options.removeMedia) categoryData.media = categoryData.media?.map((media) => {
            if (options.removeMedia?.includes(String(media._id))) {
                media.isDeleted = true;
            }
            return media;
        }) || [];
        if (options.addMedia) categoryData.media = [...(categoryData.media || []), ...(options.addMedia || [])];
        categoryData.media = moveDeletedToBack(categoryData.media);
        await categoryData.save();
    }

    async getCategories(skip = 0, limit = 15, search?: string) {
        const categories = await Categories.find({}).skip(skip).limit(limit).lean();
        return categories.map((category) => ({
            ...category,
            media: category.media.filter((media) => !media.isDeleted),
            ...(search ? { name: { $regex: search, $options: 'i' } } : {}),
        })) || [];
    }
}

export default new CategoryService();