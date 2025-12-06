import { Types } from "mongoose";
import { Media } from "../../@types/media";
import { Pricing } from "../../@types/pricing";
import Products from "../../models/products";

class ProductService {
    async createProduct(title: string, description: string, categoryId: string, type: string, media: Media[], priceDetails: Pricing) {
        return await (new Products({
            title,
            description,
            categoryId,
            type,
            media,
            priceDetails,
        }).save());
    }

    async updateProduct(productId: string, options: {
        title?: string;
        description?: string;
        categoryId?: string;
        priceDetails?: Pricing;
        removeMedia?: string[];
        addMedia?: Media[];
    }) {
        const updatedItems: {
            title?: string;
            description?: string;
            categoryId?: string;
            priceDetails?: Pricing;
            removeMedia?: string[];
            addMedia?: Media[];
        } = {};
        if (options.title) updatedItems.title = options.title;
        if (options.description) updatedItems.description = options.description;
        if (options.categoryId) updatedItems.categoryId = options.categoryId;
        if (options.priceDetails) updatedItems.priceDetails = options.priceDetails;

        const updatedRemoveMedia = options.removeMedia?.map((value) => new Types.ObjectId(value)) || [];
        const updatedAddMedia = options.addMedia?.map((value) => ({
            ...value,
            _id: new Types.ObjectId(),
        }));

        return await Products.updateOne({ _id: productId }, [
            {
                $set: {
                    ...updatedItems,
                    media: {
                        $concatArrays: [
                            { $filter: { input: "$media", as: "m", cond: { $not: { $in: ["$$m._id", updatedRemoveMedia] } } } },
                            updatedAddMedia,
                        ]
                    }
                }
            }
        ]);
    }

    async getProducts(skip = 0, limit = 15) {
        return await Products.find({}, {
            title: 1,
            categoryId: 1,
            type: 1,
            media: {
                $slice: 1,
            },
            priceDetails: 1,
            createdAt: 1,
            updatedAt: 1,
        }).skip(skip).limit(limit).lean();
    }
}

export default new ProductService();