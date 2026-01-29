"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const cart_1 = __importDefault(require("../../models/cart"));
const product_1 = __importDefault(require("./product"));
class CartService {
    async addProduct(userId, productId, designId, quantity) {
        return await (new cart_1.default({
            userId,
            productId,
            designId,
            quantity,
        }).save());
    }
    async removeProduct(userId, cartItemId) {
        return await cart_1.default.deleteOne({ userId, _id: new mongoose_1.Types.ObjectId(cartItemId), paymentId: { $exists: false } });
    }
    async updateProduct(userId, cartItemId, quantity) {
        return await cart_1.default.updateOne({ userId, _id: new mongoose_1.Types.ObjectId(cartItemId), paymentId: { $exists: false } }, [
            {
                $set: {
                    quantity,
                },
            },
        ]);
    }
    async getCart(userId, includeProductInventory = false, includeProductTax = false) {
        const cartItems = await cart_1.default.find({ userId, paymentId: { $exists: false } }, {
            userId: 1,
            productId: 1,
            designId: 1,
            quantity: 1,
            createdAt: 1,
            updatedAt: 1,
        }).populate('productId', {
            _id: 1,
            categoryId: 1,
            priceDetails: 1,
            perLayerPriceDetails: 1,
            ...(includeProductInventory ? {
                inventory: 1,
            } : {}),
            ...(includeProductTax ? {
                tax: 1,
            } : {}),
        }).populate('designId', {
            _id: 1,
            thumbnails: {
                $slice: 1,
            },
            layers: 1,
        }).lean();
        return cartItems.map((item) => {
            const { productId, designId, ...restItem } = item;
            const quantity = restItem?.quantity ?? 0;
            const productData = productId;
            const designData = designId;
            return {
                ...restItem,
                quantity,
                productData: {
                    _id: productData?._id,
                    categoryId: productData?.categoryId,
                    priceDetails: productData?.priceDetails,
                    inventory: productData?.inventory,
                    perLayerPriceDetails: productData?.perLayerPriceDetails,
                    tax: productData?.tax,
                },
                designData: {
                    _id: designData?._id,
                    thumbnails: designData?.thumbnails || [],
                    layersCount: designData?.layers?.length ?? 0,
                },
            };
        });
    }
    async duplicateCartWithPaymentId(userId, paymentId) {
        const cartItems = await cart_1.default.find({ userId, paymentId: { $exists: false } }).lean();
        return await cart_1.default.insertMany(cartItems.map((item) => ({
            userId: item?.userId,
            productId: item?.productId,
            designId: item?.designId,
            quantity: item?.quantity,
            paymentId,
        })));
    }
    async attachPaymentId(userId, paymentId) {
        return await cart_1.default.updateMany({ userId, paymentId: { $exists: false } }, {
            $set: {
                paymentId,
            },
        });
    }
    async detachPaymentId(userId, paymentId) {
        return await cart_1.default.updateMany({ userId, paymentId }, {
            $unset: {
                paymentId: "",
            },
        });
    }
    async getCartByPaymentIdAndUserId(paymentId, userId, includeProductInventory = false, includeProductDetails = false, includeDesignLayers = false) {
        const cartItems = await cart_1.default.find({ paymentId, userId }, {
            userId: 1,
            productId: 1,
            designId: 1,
            quantity: 1,
            createdAt: 1,
            updatedAt: 1,
        }).populate('productId', {
            _id: 1,
            priceDetails: 1,
            perLayerPriceDetails: 1,
            ...((includeProductInventory || includeProductDetails) ? {
                inventory: 1,
            } : {}),
            ...(includeProductDetails ? {
                title: 1,
                description: 1,
                categoryId: 1,
                type: 1,
                media: 1,
                customizations: 1,
                specifications: 1,
                parentProductId: 1,
                groupingAttributes: 1,
            } : {}),
        }).populate('designId', {
            _id: 1,
            thumbnails: 1,
            ...(includeDesignLayers ? {
                layers: 1,
            } : {}),
        }).lean();
        const parentProductIds = cartItems.map((item) => item?.productId?.parentProductId).filter((id) => id !== null && id !== undefined);
        const productDetails = (parentProductIds.length > 0 && includeProductDetails) ? await product_1.default.getProductsByIds(parentProductIds) : [];
        return cartItems.map((item) => {
            const { productId, designId, ...restItem } = item;
            const product = productId;
            const design = designId;
            const productIdStr = String(product?._id || '');
            return {
                ...restItem,
                productId: productIdStr,
                designId: design?._id ? String(design._id) : undefined,
                productData: {
                    _id: product?._id,
                    priceDetails: product?.priceDetails,
                    inventory: product?.inventory,
                    perLayerPriceDetails: product?.perLayerPriceDetails,
                    ...(includeProductDetails && {
                        title: product?.title,
                        description: product?.description,
                        categoryId: product?.categoryId,
                        type: product?.type,
                        media: product?.media,
                        customizations: product?.customizations,
                        specifications: product?.specifications,
                        parentProductId: product?.parentProductId,
                        groupingAttributes: product?.groupingAttributes,
                    }),
                    ...(includeProductDetails && productDetails.length > 0 && {
                        productDetails: productDetails.find(p => String(p?._id) === productIdStr),
                    }),
                },
                ...(design && {
                    designData: {
                        _id: design._id,
                        thumbnails: design.thumbnails || [],
                        ...(includeDesignLayers
                            ? { layers: design.layers || [] }
                            : { layersCount: design.layers?.length ?? 0 }),
                    },
                }),
            };
        });
    }
    async getCartItemById(cartItemId) {
        return await cart_1.default.findById(cartItemId).lean();
    }
}
exports.default = new CartService();
