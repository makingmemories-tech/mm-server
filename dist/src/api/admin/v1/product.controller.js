"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = __importDefault(require("../../../services/v1/product"));
const product_2 = require("./validations/product");
const mongoose_1 = require("mongoose");
const currency_symbol_map_1 = __importDefault(require("currency-symbol-map"));
const attribute_1 = __importDefault(require("../../../services/v1/attribute"));
const assets_1 = __importDefault(require("../../../utils/assets"));
class ProductController {
    async createProduct(req, res) {
        const validate = product_2.CreateProductValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { title, description, categoryId, type, media, priceDetails, perLayerPriceDetails, customizations, specifications, inventory, isFeatured, taxValue, } = validate.data;
        const currencySymbol = (0, currency_symbol_map_1.default)(priceDetails.currencyCode) || '₹';
        const perLayerCurrencySymbol = (0, currency_symbol_map_1.default)(perLayerPriceDetails?.currencyCode || '') || '₹';
        if (!currencySymbol) {
            return res.status(400).json({
                message: 'Invalid currency code',
            });
        }
        let processedMedia = [];
        if (media && Array.isArray(media) && media.length > 0) {
            const promises = [];
            media.forEach((mediaObject) => {
                promises.push((async () => {
                    const asset = await assets_1.default.moveAssetToPermanent({
                        url: mediaObject.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: mediaObject.dimensions,
                        isThumbnail: mediaObject.isThumbnail,
                    };
                })());
            });
            processedMedia = await Promise.all(promises);
        }
        let processedCustomizations = [];
        if (customizations && Array.isArray(customizations) && customizations.length > 0) {
            const promises = [];
            customizations.forEach((customization) => {
                promises.push((async () => {
                    const asset = await assets_1.default.moveAssetToPermanent({
                        url: customization.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: customization.dimensions,
                        isThumbnail: customization.isThumbnail,
                    };
                })());
            });
            processedCustomizations = await Promise.all(promises);
        }
        const conditionForPerLayerPriceDetails = perLayerPriceDetails && perLayerPriceDetails.price && perLayerPriceDetails.currencyCode && perLayerCurrencySymbol;
        await product_1.default.createProduct(title, description, categoryId, type, processedMedia, processedCustomizations, {
            price: priceDetails.price,
            currencyCode: priceDetails.currencyCode,
            currencySymbol,
        }, specifications, inventory, isFeatured, taxValue, conditionForPerLayerPriceDetails ? {
            price: perLayerPriceDetails?.price,
            currencyCode: perLayerPriceDetails?.currencyCode,
            currencySymbol: perLayerCurrencySymbol,
        } : undefined);
        res.status(200).json({
            message: 'Product created sucessfully',
        });
    }
    async updateProduct(req, res) {
        const productId = req.params?.productId;
        const { title, description, categoryId, removeMedia, addMedia, priceDetails, addCustomizations, removeCustomizations, specifications, inventory, isFeatured, taxValue, perLayerPriceDetails, } = req.body || {};
        if (!productId || !mongoose_1.Types.ObjectId.isValid(productId))
            return res.status(400).json({
                message: 'Invalid product ID',
            });
        let processedAddMedia = [];
        if (addMedia && Array.isArray(addMedia) && addMedia.length > 0) {
            const promises = [];
            addMedia.forEach((mediaObject) => {
                promises.push((async () => {
                    const asset = await assets_1.default.moveAssetToPermanent({
                        url: mediaObject.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: mediaObject.dimensions,
                        isThumbnail: mediaObject.isThumbnail,
                    };
                })());
            });
            processedAddMedia = await Promise.all(promises);
        }
        let processedAddCustomizations = [];
        if (addCustomizations && Array.isArray(addCustomizations) && addCustomizations.length > 0) {
            const promises = [];
            addCustomizations.forEach((customization) => {
                promises.push((async () => {
                    const asset = await assets_1.default.moveAssetToPermanent({
                        url: customization.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: customization.dimensions,
                        isThumbnail: customization.isThumbnail,
                    };
                })());
            });
            processedAddCustomizations = await Promise.all(promises);
        }
        const currencySymbol = (0, currency_symbol_map_1.default)(priceDetails?.currencyCode);
        const perLayerCurrencySymbol = (0, currency_symbol_map_1.default)(perLayerPriceDetails?.currencyCode || '') || '₹';
        await product_1.default.updateProduct(productId, {
            title,
            description,
            categoryId,
            removeMedia,
            addMedia: processedAddMedia,
            priceDetails: (currencySymbol && priceDetails?.price && priceDetails?.currencyCode) ? {
                price: priceDetails.price,
                currencyCode: priceDetails.currencyCode,
                currencySymbol,
            } : undefined,
            addCustomizations: processedAddCustomizations,
            removeCustomizations,
            specifications,
            inventory,
            isFeatured,
            taxValue,
            perLayerPriceDetails: (perLayerCurrencySymbol && perLayerPriceDetails?.price && perLayerPriceDetails?.currencyCode) ? {
                price: perLayerPriceDetails.price,
                currencyCode: perLayerPriceDetails.currencyCode,
                currencySymbol: perLayerCurrencySymbol,
            } : undefined,
        });
        res.status(200).json({
            message: 'Product updated sucessfully',
        });
    }
    async createVariantProduct(req, res) {
        const productId = req.params?.productId;
        if (!productId || !mongoose_1.Types.ObjectId.isValid(productId))
            return res.status(400).json({
                message: 'Invalid product ID',
            });
        const validate = product_2.CreateVariantProductValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { title, description, priceDetails, perLayerPriceDetails, media, customizations, specifications, groupingAttributes, } = validate.data;
        if (groupingAttributes && groupingAttributes.length > 0) {
            if (!title && !description && !priceDetails && !media && !customizations && !specifications) {
                return res.status(400).json({
                    message: 'Atleast 1 field is required',
                });
            }
        }
        let processedMedia = [];
        if (media && Array.isArray(media) && media.length > 0) {
            const promises = [];
            media.forEach((mediaObject) => {
                promises.push((async () => {
                    const asset = await assets_1.default.moveAssetToPermanent({
                        url: mediaObject.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: mediaObject.dimensions,
                        isThumbnail: mediaObject.isThumbnail,
                    };
                })());
            });
            processedMedia = await Promise.all(promises);
        }
        let processedCustomizations = [];
        if (customizations && Array.isArray(customizations) && customizations.length > 0) {
            const promises = [];
            customizations.forEach((customization) => {
                promises.push((async () => {
                    const asset = await assets_1.default.moveAssetToPermanent({
                        url: customization.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: customization.dimensions,
                        isThumbnail: customization.isThumbnail,
                    };
                })());
            });
            processedCustomizations = await Promise.all(promises);
        }
        const currencySymbol = (0, currency_symbol_map_1.default)(priceDetails?.currencyCode || '');
        const perLayerCurrencySymbol = (0, currency_symbol_map_1.default)(perLayerPriceDetails?.currencyCode || '') || '₹';
        const variantProduct = await product_1.default.createVariantProduct(productId, {
            title,
            description,
            priceDetails: (priceDetails && priceDetails.price && priceDetails.currencyCode && currencySymbol) ? {
                price: priceDetails.price,
                currencyCode: priceDetails.currencyCode,
                currencySymbol,
            } : undefined,
            media: processedMedia,
            customizations: processedCustomizations,
            specifications,
            perLayerPriceDetails: (perLayerCurrencySymbol && perLayerPriceDetails?.price && perLayerPriceDetails?.currencyCode) ? {
                price: perLayerPriceDetails.price,
                currencyCode: perLayerPriceDetails.currencyCode,
                currencySymbol: perLayerCurrencySymbol,
            } : undefined,
        }, groupingAttributes);
        res.status(200).json({
            message: 'Variant product created sucessfully',
            data: variantProduct,
        });
    }
    async getProducts(req, res) {
        let { limit = 15, page = 1, categoryId, search, } = req.query || {};
        const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50)
            limit = 50;
        if (categoryId && (typeof categoryId !== 'string' || !mongoose_1.Types.ObjectId.isValid(categoryId))) {
            return res.status(400).json({
                message: 'Invalid category ID',
            });
        }
        if (search && typeof search !== 'string') {
            return res.status(400).json({
                message: 'Invalid search',
            });
        }
        const response = await product_1.default.getProducts(skip, Number(limit) + 1, categoryId, search);
        const hasMore = response.length > Number(limit);
        res.status(200).json({
            data: response.slice(0, Number(limit)),
            hasMore,
        });
    }
    async getProductDetails(req, res) {
        const productId = req.params?.productId;
        if (!productId || !mongoose_1.Types.ObjectId.isValid(productId))
            return res.status(400).json({
                message: 'Invalid product ID',
            });
        const attributes = await attribute_1.default.getAttributesByProductId(productId);
        const { product, variants, } = await product_1.default.getCompleteProductDetails(productId, attributes?.length > 0);
        if (!product)
            return res.status(404).json({
                message: 'Product not found',
            });
        res.status(200).json({
            data: product,
            variants,
            attributes,
        });
    }
}
exports.default = new ProductController();
