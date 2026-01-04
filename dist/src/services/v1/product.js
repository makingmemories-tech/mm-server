"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const products_1 = __importDefault(require("../../models/products"));
class ProductService {
    async createProduct(title, description, categoryId, type, media, customizations, priceDetails, specifications) {
        return await (new products_1.default({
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
    async createVariantProduct(parentProductId, options, groupingAttributes) {
        const product = await products_1.default.findOne({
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
        return await (new products_1.default({
            ...options,
            parentProductId,
            groupingAttributes,
            categoryId: product.categoryId,
            type: product.type,
        }).save());
    }
    async updateProduct(productId, options) {
        const updatedItems = {};
        if (options.title)
            updatedItems.title = options.title;
        if (options.description)
            updatedItems.description = options.description;
        if (options.categoryId)
            updatedItems.categoryId = options.categoryId;
        if (options.priceDetails)
            updatedItems.priceDetails = options.priceDetails;
        const updatedRemoveMedia = options.removeMedia?.map((value) => new mongoose_1.Types.ObjectId(value)) || [];
        const updatedAddMedia = options.addMedia?.map((value) => ({
            ...value,
            _id: new mongoose_1.Types.ObjectId(),
        }));
        const updatedRemoveCustomizations = options.removeCustomizations?.map((value) => new mongoose_1.Types.ObjectId(value)) || [];
        const updatedAddCustomizations = options.addCustomizations?.map((value) => ({
            ...value,
            _id: new mongoose_1.Types.ObjectId(),
        }));
        const updatedRemoveSpecifications = options.removeSpecifications?.map((value) => new mongoose_1.Types.ObjectId(value)) || [];
        const updatedAddSpecifications = options.addSpecifications?.map((value) => ({
            ...value,
            _id: new mongoose_1.Types.ObjectId(),
        }));
        return await products_1.default.updateOne({ _id: productId }, [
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
        return await products_1.default.find({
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
    async getPaginatedProducts(page = 1, limit = 10, filterQuery, sortQuery) {
        const response = await products_1.default.paginate(filterQuery, {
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
    async getProductDetails(productId) {
        const product = await products_1.default.findOne({ _id: productId }, {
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
        if (product?.parentProductId)
            throw new Error('Product is a variant');
        const variants = await products_1.default.find({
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
        return await products_1.default.find({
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
    async getProductInventory(productIds) {
        const productData = await products_1.default.find({ _id: { $in: productIds } }, {
            inventory: 1,
        }).lean();
        if (!productData)
            throw new Error('Product not found');
        if (productData.length === 1)
            return {
                [String(productData[0]?._id)]: productData[0]?.inventory,
            };
        return productData.reduce((acc, item) => {
            acc[String(item._id)] = item?.inventory;
            return acc;
        }, {});
    }
    async updateProductInventory(productId, quantity) {
        return await products_1.default.updateOne({ _id: productId }, {
            $inc: {
                inventory: -1 * quantity,
            },
        });
    }
    async bulkUpdateProductInventory(productData) {
        const productsToUpdate = productData.map((item) => ({
            updateOne: {
                filter: {
                    _id: new mongoose_1.Types.ObjectId(item.productId),
                    inventory: { $gte: item.quantity },
                },
                update: { $inc: { inventory: -1 * item.quantity } },
            }
        }));
        if (productsToUpdate.length === 0)
            return;
        return await products_1.default.bulkWrite(productsToUpdate);
    }
    async getProductsByIds(productIds) {
        const products = await products_1.default.find({ _id: { $in: productIds } }, {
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
exports.default = new ProductService();
