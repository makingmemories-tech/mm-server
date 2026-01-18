import { Request, Response } from "express";
import ProductService from "../../../services/v1/product";
import { CreateProductValidation, CreateVariantProductValidation } from "./validations/product";
import { Types } from "mongoose";
import getSymbolFromCurrency from 'currency-symbol-map'
import AttributeService from "../../../services/v1/attribute";

class ProductController {
    async createProduct(req: Request, res: Response) {
        const validate = CreateProductValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }

        const {
            title,
            description,
            categoryId,
            type,
            media,
            priceDetails,
            perLayerPriceDetails,
            customizations,
            specifications,
            inventory,
            isFeatured,
            taxValue,
        } = validate.data;
        const currencySymbol = getSymbolFromCurrency(priceDetails.currencyCode) || '₹';
        const perLayerCurrencySymbol = getSymbolFromCurrency(perLayerPriceDetails?.currencyCode || '') || '₹';

        if (!currencySymbol) {
            return res.status(400).json({
                message: 'Invalid currency code',
            });
        }

        const conditionForPerLayerPriceDetails = perLayerPriceDetails && perLayerPriceDetails.price && perLayerPriceDetails.currencyCode && perLayerCurrencySymbol;
        await ProductService.createProduct(
            title,
            description,
            categoryId,
            type,
            media,
            customizations,
            {
                price: priceDetails.price,
                currencyCode: priceDetails.currencyCode,
                currencySymbol,
            },
            specifications,
            inventory,
            isFeatured,
            taxValue,
            conditionForPerLayerPriceDetails ? {
                price: perLayerPriceDetails?.price,
                currencyCode: perLayerPriceDetails?.currencyCode,
                currencySymbol: perLayerCurrencySymbol,
            } : undefined,
        );

        res.status(200).json({
            message: 'Product created sucessfully',
        });
    }

    async updateProduct(req: Request, res: Response) {
        const productId = req.params?.productId;
        const {
            title,
            description,
            categoryId,
            removeMedia,
            addMedia,
            priceDetails,
            addCustomizations,
            removeCustomizations,
            specifications,
            inventory,
            isFeatured,
            taxValue,
            perLayerPriceDetails,
        } = req.body || {};

        if (!productId || !Types.ObjectId.isValid(productId)) return res.status(400).json({
            message: 'Invalid product ID',
        });

        const currencySymbol = getSymbolFromCurrency(priceDetails?.currencyCode);
        const perLayerCurrencySymbol = getSymbolFromCurrency(perLayerPriceDetails?.currencyCode || '') || '₹';
        await ProductService.updateProduct(
            productId,
            {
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
            }
        );

        res.status(200).json({
            message: 'Product updated sucessfully',
        });
    }

    async createVariantProduct(req: Request, res: Response) {
        const productId = req.params?.productId;
        if (!productId || !Types.ObjectId.isValid(productId)) return res.status(400).json({
            message: 'Invalid product ID',
        });

        const validate = CreateVariantProductValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }

        const {
            title,
            description,
            priceDetails,
            perLayerPriceDetails,
            media,
            customizations,
            specifications,
            groupingAttributes,
        } = validate.data;

        if (groupingAttributes && groupingAttributes.length > 0) {
            if (!title && !description && !priceDetails && !media && !customizations && !specifications) {
                return res.status(400).json({
                    message: 'Atleast 1 field is required',
                });
            }
        }

        const currencySymbol = getSymbolFromCurrency(priceDetails?.currencyCode || '');
        const perLayerCurrencySymbol = getSymbolFromCurrency(perLayerPriceDetails?.currencyCode || '') || '₹';
        const variantProduct = await ProductService.createVariantProduct(productId, {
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

    async getProducts(req: Request, res: Response) {
        let {
            limit = 15,
            page = 1,
        } = req.query || {};

        const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50) limit = 50;

        const response = await ProductService.getProducts(skip, Number(limit) + 1);
        const hasMore = response.length > Number(limit);

        res.status(200).json({
            data: response.slice(0, Number(limit)),
            hasMore,
        });
    }

    async getProductDetails(req: Request, res: Response) {
        const productId = req.params?.productId;
        if (!productId || !Types.ObjectId.isValid(productId)) return res.status(400).json({
            message: 'Invalid product ID',
        });

        const attributes = await AttributeService.getAttributesByProductId(productId);
        const {
            product,
            variants,
        } = await ProductService.getCompleteProductDetails(productId, attributes?.length > 0);

        if (!product) return res.status(404).json({
            message: 'Product not found',
        });

        res.status(200).json({
            data: product,
            variants,
            attributes,
        });
    }
}

export default new ProductController();