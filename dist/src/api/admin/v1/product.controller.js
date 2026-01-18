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
        const conditionForPerLayerPriceDetails = perLayerPriceDetails && perLayerPriceDetails.price && perLayerPriceDetails.currencyCode && perLayerCurrencySymbol;
        await product_1.default.createProduct(title, description, categoryId, type, media, customizations, {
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
        const currencySymbol = (0, currency_symbol_map_1.default)(priceDetails?.currencyCode);
        const perLayerCurrencySymbol = (0, currency_symbol_map_1.default)(perLayerPriceDetails?.currencyCode || '') || '₹';
        await product_1.default.updateProduct(productId, {
            title,
            description,
            categoryId,
            removeMedia,
            addMedia,
            priceDetails: (currencySymbol && priceDetails?.price && priceDetails?.currencyCode) ? {
                price: priceDetails.price,
                currencyCode: priceDetails.currencyCode,
                currencySymbol,
            } : undefined,
            addCustomizations,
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
            media,
            customizations,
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
        let { limit = 15, page = 1, } = req.query || {};
        const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50)
            limit = 50;
        const response = await product_1.default.getProducts(skip, Number(limit) + 1);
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
