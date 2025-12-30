import { Types } from "mongoose";
import { Media } from "../../@types/media";
import { Pricing } from "../../@types/pricing";
import Products from "../../models/products";
import { Specification } from "../../@types/product";

class ProductService {
    async createProduct(title: string, description: string, categoryId: string, type: string, media: Media[], customizations: Media[], priceDetails: Pricing, specifications?: Specification[]) {
        return await (new Products({
            title,
            description,
            categoryId,
            type,
            media,
            priceDetails,
            customizations,
            specifications,
        }).save());
    }

    async updateProduct(productId: string, options: {
        title?: string;
        description?: string;
        categoryId?: string;
        priceDetails?: Pricing;
        removeMedia?: string[];
        addMedia?: Media[];
        addCustomizations?: Media[];
        removeCustomizations?: string[];
        addSpecifications?: Specification[];
        removeSpecifications?: string[];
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

        const updatedRemoveCustomizations = options.removeCustomizations?.map((value) => new Types.ObjectId(value)) || [];
        const updatedAddCustomizations = options.addCustomizations?.map((value) => ({
            ...value,
            _id: new Types.ObjectId(),
        }));

        const updatedRemoveSpecifications = options.removeSpecifications?.map((value) => new Types.ObjectId(value)) || [];
        const updatedAddSpecifications = options.addSpecifications?.map((value) => ({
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
                    },
                    customizations: {
                        $concatArrays: [
                            { $filter: { input: "$customizations", as: "c", cond: { $not: { $in: ["$$c._id", updatedRemoveCustomizations] } } } },
                            updatedAddCustomizations,
                        ]
                    },
                    specifications: {
                        $concatArrays: [
                            { $filter: { input: "$specifications", as: "s", cond: { $not: { $in: ["$$s._id", updatedRemoveSpecifications] } } } },
                            updatedAddSpecifications,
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

    async getPaginatedProducts(page = 1, limit = 10, filterQuery: any, sortQuery: any) {
        const response = await Products.paginate(filterQuery, {
            page,
            limit,
            lean: true,
            projection: {
                title: 1,
                categoryId: 1,
                type: 1,
                media: {
                    $slice: 1,
                },
                priceDetails: 1,
                createdAt: 1,
                updatedAt: 1,
            },
            sort: sortQuery,
        });
        return response;
    }

    async getProductDetails(productId: string) {
        return await Products.findOne({ _id: productId }).lean();
    }

    async getFeaturedProducts() {
        return await Products.find({
            isFeatured: true,
        }, {
            title: 1,
            categoryId: 1,
            type: 1,
            media: {
                $slice: 1,
            },
            priceDetails: 1,
            createdAt: 1,
            updatedAt: 1,
        }).limit(4).lean();
    }
}

export default new ProductService();