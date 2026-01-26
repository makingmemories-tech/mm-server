import { Request, Response } from "express";
import ProductService from "../../../services/v1/product";
import { CreateProductValidation, CreateVariantProductValidation } from "./validations/product";
import { Types } from "mongoose";
import getSymbolFromCurrency from 'currency-symbol-map'
import AttributeService from "../../../services/v1/attribute";
import AssetsUtils from "../../../utils/assets";
import { Media } from "../../../@types/media";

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

        let processedMedia: Media[] = [];
        if (media && Array.isArray(media) && media.length > 0) {
            const promises: Promise<Media>[] = [];
            media.forEach((mediaObject: Media) => {
                promises.push((async () => {
                    const asset = await AssetsUtils.moveAssetToPermanent({
                        url: mediaObject.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: mediaObject.dimensions,
                        isThumbnail: mediaObject.isThumbnail,
                    }
                })());
            })
            processedMedia = await Promise.all(promises);
        }

        let processedCustomizations: Media[] = [];
        if (customizations && Array.isArray(customizations) && customizations.length > 0) {
            const promises: Promise<Media>[] = [];
            customizations.forEach((customization: Media) => {
                promises.push((async () => {
                    const asset = await AssetsUtils.moveAssetToPermanent({
                        url: customization.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: customization.dimensions,
                        isThumbnail: customization.isThumbnail,
                    }
                })());
            })
            processedCustomizations = await Promise.all(promises);
        }

        const conditionForPerLayerPriceDetails = perLayerPriceDetails && perLayerPriceDetails.price && perLayerPriceDetails.currencyCode && perLayerCurrencySymbol;
        await ProductService.createProduct(
            title,
            description,
            categoryId,
            type,
            processedMedia,
            processedCustomizations,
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

        let processedAddMedia: Media[] = [];
        if (addMedia && Array.isArray(addMedia) && addMedia.length > 0) {
            const promises: Promise<Media>[] = [];
            addMedia.forEach((mediaObject: Media) => {
                promises.push((async () => {
                    const asset = await AssetsUtils.moveAssetToPermanent({
                        url: mediaObject.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: mediaObject.dimensions,
                        isThumbnail: mediaObject.isThumbnail,
                    }
                })());
            })
            processedAddMedia = await Promise.all(promises);
        }

        let processedAddCustomizations: Media[] = [];
        if (addCustomizations && Array.isArray(addCustomizations) && addCustomizations.length > 0) {
            const promises: Promise<Media>[] = [];
            addCustomizations.forEach((customization: Media) => {
                promises.push((async () => {
                    const asset = await AssetsUtils.moveAssetToPermanent({
                        url: customization.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: customization.dimensions,
                        isThumbnail: customization.isThumbnail,
                    }
                })());
            })
            processedAddCustomizations = await Promise.all(promises);
        }

        const currencySymbol = getSymbolFromCurrency(priceDetails?.currencyCode);
        const perLayerCurrencySymbol = getSymbolFromCurrency(perLayerPriceDetails?.currencyCode || '') || '₹';
        await ProductService.updateProduct(
            productId,
            {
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

        let processedMedia: Media[] = [];
        if (media && Array.isArray(media) && media.length > 0) {
            const promises: Promise<Media>[] = [];
            media.forEach((mediaObject: Media) => {
                promises.push((async () => {
                    const asset = await AssetsUtils.moveAssetToPermanent({
                        url: mediaObject.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: mediaObject.dimensions,
                        isThumbnail: mediaObject.isThumbnail,
                    }
                })());
            })
            processedMedia = await Promise.all(promises);
        }

        let processedCustomizations: Media[] = [];
        if (customizations && Array.isArray(customizations) && customizations.length > 0) {
            const promises: Promise<Media>[] = [];
            customizations.forEach((customization: Media) => {
                promises.push((async () => {
                    const asset = await AssetsUtils.moveAssetToPermanent({
                        url: customization.url,
                    });
                    return {
                        key: asset.key,
                        url: asset.url,
                        dimensions: customization.dimensions,
                        isThumbnail: customization.isThumbnail,
                    }
                })());
            })
            processedCustomizations = await Promise.all(promises);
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

    async getProducts(req: Request, res: Response) {
        let {
            limit = 15,
            page = 1,
            categoryId,
            search,
        } = req.query || {};

        const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50) limit = 50;

        if (categoryId && (typeof categoryId !== 'string' || !Types.ObjectId.isValid(categoryId))) {
            return res.status(400).json({
                message: 'Invalid category ID',
            });
        }

        if (search && typeof search !== 'string') {
            return res.status(400).json({
                message: 'Invalid search',
            });
        }

        const response = await ProductService.getProducts(skip, Number(limit) + 1, categoryId, search);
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