import { Types } from "mongoose";
import { Media } from "../../@types/media";
import { Pricing } from "../../@types/pricing";
import Products from "../../models/products";
import { Specification } from "../../@types/product";
import { TAX_TYPE } from "../../constants/products";
import { moveDeletedToBack } from "../../utils/common";

class ProductService {
    async createProduct(title: string, description: string, categoryId: string, type: string, media: Media[], customizations: Media[], priceDetails: Pricing, specifications?: Specification[], inventory?: number, isFeatured?: boolean, taxValue?: number, perLayerPriceDetails?: Pricing) {
        return await (new Products({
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
                taxType: TAX_TYPE.PERCENTAGE,
                taxValue,
            },
            perLayerPriceDetails,
        }).save());
    }

    async createVariantProduct(parentProductId: string, options: {
        title?: string;
        description?: string;
        priceDetails?: Pricing;
        perLayerPriceDetails?: Pricing;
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

        const validateExistingGroupingAttributes = await Products.findOne({
            parentProductId,
            groupingAttributes: { $in: groupingAttributes },
        });

        if (validateExistingGroupingAttributes) {
            throw new Error('Grouping attributes already exist');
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
        perLayerPriceDetails?: Pricing;
        removeMedia?: string[];
        addMedia?: Media[];
        addCustomizations?: Media[];
        removeCustomizations?: string[];
        specifications?: Specification[];
        inventory?: number;
        isFeatured?: boolean;
        taxValue?: number;
    }) {
        const product = await Products.findOne({ _id: productId });
        if (!product) throw new Error('Product not found');
        if (options.title) product.title = options.title;
        if (options.description) product.description = options.description;
        if (options.categoryId) product.categoryId = options.categoryId;
        if (options.priceDetails) product.priceDetails = options.priceDetails;
        if (options.perLayerPriceDetails) product.perLayerPriceDetails = options.perLayerPriceDetails;
        if (options.inventory) product.inventory = options.inventory;
        if (options.isFeatured) product.isFeatured = options.isFeatured;
        if (options.taxValue) product.tax = {
            taxType: TAX_TYPE.PERCENTAGE,
            taxValue: options.taxValue,
        };
        if (options.removeMedia) product.media = product.media?.map((media) => {
            if (options.removeMedia?.includes(String(media._id))) {
                media.isDeleted = true;
            }
            return media;
        }) || [];
        if (options.addMedia) product.media = [...(product.media || []), ...(options.addMedia || [])];
        if (options.removeCustomizations) product.customizations = product.customizations?.map((customization) => {
            if (options.removeCustomizations?.includes(String(customization._id))) {
                customization.isDeleted = true;
            }
            return customization;
        }) || [];
        if (options.addCustomizations) product.customizations = [...(product.customizations || []), ...(options.addCustomizations || [])];
        if (options.specifications) product.specifications = options.specifications;
        product.media = moveDeletedToBack(product.media);
        product.customizations = moveDeletedToBack(product.customizations);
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

    async getProducts(skip = 0, limit = 15, categoryId?: string, search?: string) {
        const products = await Products.find({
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

    async getProductDetails(productId: string, includeVariants = true) {
        const product = await Products.findOne({ _id: productId }, {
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
        if (product?.parentProductId) throw new Error('Product is a variant');
        const variants = includeVariants ? await Products.find({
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

    async getCompleteProductDetails(productId: string, includeVariants = true) {
        const product = await Products.findOne({ _id: productId }).lean();
        if (product?.parentProductId) throw new Error('Product is a variant');
        const variants = includeVariants ? await Products.find({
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

export default new ProductService();