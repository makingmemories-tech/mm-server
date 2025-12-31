import { Request, Response } from "express";
import ProductService from "../../../services/v1/product";
import { CreateProductValidation, CreateVariantProductValidation } from "./validations/product";
import { Types } from "mongoose";
import getSymbolFromCurrency from 'currency-symbol-map'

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
            customizations,
            specifications,
        } = validate.data;
        const currencySymbol = getSymbolFromCurrency(priceDetails.currencyCode);

        if (!currencySymbol) {
            return res.status(400).json({
                message: 'Invalid currency code',
            });
        }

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
            addSpecifications,
            removeSpecifications,
        } = req.body || {};

        if (!productId || !Types.ObjectId.isValid(productId)) return res.status(400).json({
            message: 'Invalid product ID',
        });

        const currencySymbol = getSymbolFromCurrency(priceDetails?.currencyCode);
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
                addSpecifications,
                removeSpecifications,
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
}

export default new ProductController();