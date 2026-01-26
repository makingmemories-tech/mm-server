"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const products_1 = __importDefault(require("../../models/products"));
const products_2 = require("../../constants/products");
const common_1 = require("../../utils/common");
class ProductService {
    async createProduct(title, description, categoryId, type, media, customizations, priceDetails, specifications, inventory, isFeatured, taxValue, perLayerPriceDetails) {
        return await (new products_1.default({
            title,
            description,
            categoryId,
            type,
            media,
            priceDetails,
            customizations,
            specifications,
            inventory,
            isFeatured,
            tax: {
                taxType: products_2.TAX_TYPE.PERCENTAGE,
                taxValue,
            },
            perLayerPriceDetails,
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
        const validateExistingGroupingAttributes = await products_1.default.findOne({
            parentProductId,
            groupingAttributes: { $in: groupingAttributes },
        });
        if (validateExistingGroupingAttributes) {
            throw new Error('Grouping attributes already exist');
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
        const product = await products_1.default.findOne({ _id: productId });
        if (!product)
            throw new Error('Product not found');
        if (options.title)
            product.title = options.title;
        if (options.description)
            product.description = options.description;
        if (options.categoryId)
            product.categoryId = options.categoryId;
        if (options.priceDetails)
            product.priceDetails = options.priceDetails;
        if (options.perLayerPriceDetails)
            product.perLayerPriceDetails = options.perLayerPriceDetails;
        if (options.inventory)
            product.inventory = options.inventory;
        if (options.isFeatured)
            product.isFeatured = options.isFeatured;
        if (options.taxValue)
            product.tax = {
                taxType: products_2.TAX_TYPE.PERCENTAGE,
                taxValue: options.taxValue,
            };
        if (options.removeMedia)
            product.media = product.media?.map((media) => {
                if (options.removeMedia?.includes(String(media._id))) {
                    media.isDeleted = true;
                }
                return media;
            }) || [];
        if (options.addMedia)
            product.media = [...(product.media || []), ...(options.addMedia || [])];
        if (options.removeCustomizations)
            product.customizations = product.customizations?.map((customization) => {
                if (options.removeCustomizations?.includes(String(customization._id))) {
                    customization.isDeleted = true;
                }
                return customization;
            }) || [];
        if (options.addCustomizations)
            product.customizations = [...(product.customizations || []), ...(options.addCustomizations || [])];
        if (options.specifications)
            product.specifications = options.specifications;
        product.media = (0, common_1.moveDeletedToBack)(product.media);
        product.customizations = (0, common_1.moveDeletedToBack)(product.customizations);
        await product.save();
        // return await Products.updateOne({ _id: productId }, [
        //     {
        //         $set: {
        //             ...updatedItems,
        //             media: {
        //                 $concatArrays: [
        //                     { $filter: { input: "$media", as: "m", cond: { $not: { $in: ["$$m._id", updatedRemoveMedia] } } } },
        //                     updatedAddMedia,
        //                 ]
        //             },
        //             customizations: {
        //                 $concatArrays: [
        //                     { $filter: { input: "$customizations", as: "c", cond: { $not: { $in: ["$$c._id", updatedRemoveCustomizations] } } } },
        //                     updatedAddCustomizations,
        //                 ]
        //             },
        //             specifications: {
        //                 $concatArrays: [
        //                     { $filter: { input: "$specifications", as: "s", cond: { $not: { $in: ["$$s._id", updatedRemoveSpecifications] } } } },
        //                     updatedAddSpecifications,
        //                 ]
        //             }
        //         }
        //     }
        // ]);
    }
    async getProducts(skip = 0, limit = 15, categoryId, search) {
        const products = await products_1.default.find({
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
            ...(categoryId ? { categoryId } : {}),
            ...(search ? { title: { $regex: search, $options: 'i' } } : {}),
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
        return products.map((product) => ({
            ...product,
            media: product.media?.filter((media) => !media.isDeleted) || [],
            customizations: product.customizations?.filter((customization) => !customization.isDeleted) || [],
        })) || [];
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
    async getProductDetails(productId, includeVariants = true) {
        const product = await products_1.default.findOne({ _id: productId }, {
            title: 1,
            media: 1,
            priceDetails: 1,
            perLayerPriceDetails: 1,
            description: 1,
            specifications: 1,
            customizations: 1,
            createdAt: 1,
            updatedAt: 1,
            categoryId: 1,
            type: 1,
            inventory: 1,
            tax: 1,
        }).lean();
        if (product?.parentProductId)
            throw new Error('Product is a variant');
        const variants = includeVariants ? await products_1.default.find({
            parentProductId: productId,
        }, {
            title: 1,
            media: 1,
            priceDetails: 1,
            perLayerPriceDetails: 1,
            description: 1,
            specifications: 1,
            customizations: 1,
            createdAt: 1,
            updatedAt: 1,
            groupingAttributes: 1,
            inventory: 1,
            tax: 1,
        }).lean() : [];
        return {
            product: {
                ...product,
                media: product?.media?.filter((media) => !media.isDeleted) || [],
                customizations: product?.customizations?.filter((customization) => !customization.isDeleted) || [],
            },
            variants: variants.map((variant) => ({
                ...variant,
                media: variant.media?.filter((media) => !media.isDeleted) || [],
                customizations: variant.customizations?.filter((customization) => !customization.isDeleted) || [],
            })) || [],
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
            inventory: {
                $gt: 0,
            },
            isDeleted: false,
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
            perLayerPriceDetails: 1,
            createdAt: 1,
            updatedAt: 1,
        }).lean();
        return products.map((product) => ({
            ...product,
            media: product.media?.filter((media) => !media.isDeleted) || [],
            customizations: product.customizations?.filter((customization) => !customization.isDeleted) || [],
        })) || [];
    }
    async getCompleteProductDetails(productId, includeVariants = true) {
        const product = await products_1.default.findOne({ _id: productId }).lean();
        if (product?.parentProductId)
            throw new Error('Product is a variant');
        const variants = includeVariants ? await products_1.default.find({
            parentProductId: productId,
        }).lean() : [];
        return {
            product: {
                ...product,
                media: product?.media?.filter((media) => !media.isDeleted) || [],
                customizations: product?.customizations?.filter((customization) => !customization.isDeleted) || [],
            },
            variants: variants.map((variant) => ({
                ...variant,
                media: variant.media?.filter((media) => !media.isDeleted) || [],
                customizations: variant.customizations?.filter((customization) => !customization.isDeleted) || [],
            })) || [],
        };
    }
}
exports.default = new ProductService();
