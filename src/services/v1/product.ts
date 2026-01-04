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

    async createVariantProduct(parentProductId: string, options: {
        title?: string;
        description?: string;
        priceDetails?: Pricing;
        media?: Media[];
        customizations?: Media[];
        specifications?: Specification[];
    }, groupingAttributes?: string[]) {
        const product = await Products.findOne({ 
            _id: parentProductId,
            $or: [
                {
                    parentProductId: {
                        $exists: false,
                    },
                },
                {
                    parentProductId: null,
                },
            ],
        });

        if (!product) {
            throw new Error('Parent product not found');
        }

        return await (new Products({
            ...options,
            parentProductId,
            groupingAttributes,
            categoryId: product.categoryId,
            type: product.type,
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
        return await Products.find({
            $or: [
                {
                    parentProductId: {
                        $exists: false,
                    },
                },
                {
                    parentProductId: null,
                },
            ],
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
        const product = await Products.findOne({ _id: productId }, {
            title: 1,
            media: 1,
            priceDetails: 1,
            description: 1,
            specifications: 1,
            customizations: 1,
            createdAt: 1,
            updatedAt: 1,
            categoryId: 1,
            type: 1,
            inventory: 1,
        }).lean();
        if (product?.parentProductId) throw new Error('Product is a variant');
        const variants = await Products.find({
            parentProductId: productId,
        }, {
            title: 1,
            media: 1,
            priceDetails: 1,
            description: 1,
            specifications: 1,
            customizations: 1,
            createdAt: 1,
            updatedAt: 1,
            groupingAttributes: 1,
            inventory: 1,
        }).lean();
        return {
            product,
            variants,
        };
    }

    async getFeaturedProducts() {
        return await Products.find({
            isFeatured: true,
            $or: [
                {
                    parentProductId: {
                        $exists: false,
                    },
                },
                {
                    parentProductId: null,
                },
            ],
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

    async getProductInventory(productIds: string[]) {
        const productData = await Products.find({ _id: { $in : productIds } }, {
            inventory: 1,
        }).lean();
        if (!productData) throw new Error('Product not found');
        if (productData.length === 1) return {
            [String(productData[0]?._id)]: productData[0]?.inventory,
        };
        return productData.reduce((acc, item) => {
            acc[String(item._id)] = item?.inventory;
            return acc;
        }, {} as Record<string, number>);
    }

    async updateProductInventory(productId: string, quantity: number) {
        return await Products.updateOne({ _id: productId }, {
            $inc: {
                inventory: -1 * quantity,
            },
        });
    }

    async bulkUpdateProductInventory(productData: { productId: string, quantity: number }[]) {
        const productsToUpdate = productData.map((item) => ({
            updateOne: {
                filter: { 
                    _id: new Types.ObjectId(item.productId),
                    inventory: { $gte: item.quantity },
                },
                update: { $inc: { inventory: -1 * item.quantity } },
            }
        }));
        if (productsToUpdate.length === 0) return;
        return await Products.bulkWrite(productsToUpdate);
    }

    async getProductsByIds(productIds: string[]) {
        const products = await Products.find({ _id: { $in: productIds } }, {
            _id: 1,
            title: 1,
            description: 1,
            categoryId: 1,
            type: 1,
            media: 1,
            customizations: 1,
            specifications: 1,
            parentProductId: 1,
            groupingAttributes: 1,
            inventory: 1,
            priceDetails: 1,
            createdAt: 1,
            updatedAt: 1,
        }).lean();

        return products;
    }
}

export default new ProductService();