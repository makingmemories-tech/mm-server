"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const cart_1 = __importDefault(require("../../models/cart"));
const product_1 = __importDefault(require("./product"));
class CartService {
    async addProduct(userId, productId, quantity, customizedMedia) {
        return await (new cart_1.default({
            userId,
            productId,
            quantity,
            customizedMedia,
        }).save());
    }
    async removeProduct(userId, cartItemId) {
        return await cart_1.default.deleteOne({ userId, _id: new mongoose_1.Types.ObjectId(cartItemId), paymentId: { $exists: false } });
    }
    async updateProduct(userId, cartItemId, quantity, addCustomizedMedia, removeCustomizedMedia) {
        const updatedRemoveCustomizedMedia = removeCustomizedMedia?.map((value) => new mongoose_1.Types.ObjectId(value)) || [];
        const updatedAddCustomizedMedia = addCustomizedMedia?.map((value) => ({
            ...value,
            _id: new mongoose_1.Types.ObjectId(),
        }));
        return await cart_1.default.updateOne({ userId, _id: new mongoose_1.Types.ObjectId(cartItemId), paymentId: { $exists: false } }, [
            {
                $set: {
                    quantity,
                    customizedMedia: {
                        $concatArrays: [
                            { $filter: { input: "$customizedMedia", as: "m", cond: { $not: { $in: ["$$m._id", updatedRemoveCustomizedMedia] } } } },
                            updatedAddCustomizedMedia,
                        ],
                    },
                },
            },
        ]);
    }
    async getCart(userId, includeProductInventory = false, includeProductTax = false) {
        const cartItems = await cart_1.default.find({ userId, paymentId: { $exists: false } }, {
            userId: 1,
            productId: 1,
            quantity: 1,
            customizedMedia: 1,
            createdAt: 1,
            updatedAt: 1,
        }).populate('productId', {
            _id: 1,
            categoryId: 1,
            priceDetails: 1,
            ...(includeProductInventory ? {
                inventory: 1,
            } : {}),
            ...(includeProductTax ? {
                tax: 1,
            } : {}),
        }).lean();
        return cartItems.map((item) => {
            const { productId, ...restItem } = item;
            const quantity = restItem?.quantity ?? 0;
            const productData = productId;
            return {
                ...restItem,
                quantity,
                productData: {
                    _id: productData?._id,
                    categoryId: productData?.categoryId,
                    priceDetails: productData?.priceDetails,
                    inventory: productData?.inventory,
                    tax: productData?.tax,
                },
            };
        });
    }
    async duplicateCartWithPaymentId(userId, paymentId) {
        const cartItems = await cart_1.default.find({ userId, paymentId: { $exists: false } }).lean();
        return await cart_1.default.insertMany(cartItems.map((item) => ({
            userId: item?.userId,
            productId: item?.productId,
            quantity: item?.quantity,
            customizedMedia: item?.customizedMedia,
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
    async getCartByPaymentIdAndUserId(paymentId, userId, includeProductInventory = false, includeProductDetails = false) {
        const cartItems = await cart_1.default.find({ paymentId, userId }, {
            userId: 1,
            productId: 1,
            quantity: 1,
            customizedMedia: 1,
            createdAt: 1,
            updatedAt: 1,
        }).populate('productId', {
            _id: 1,
            priceDetails: 1,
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
        }).lean();
        const parentProductIds = cartItems.map((item) => item?.productId?.parentProductId).filter((id) => id !== null && id !== undefined);
        const productDetails = (parentProductIds.length > 0 && includeProductDetails) ? await product_1.default.getProductsByIds(parentProductIds) : [];
        return cartItems.map((item) => {
            const { productId, ...restItem } = item;
            const productData = productId;
            return {
                ...restItem,
                productData: {
                    _id: productData?._id,
                    priceDetails: productData?.priceDetails,
                    inventory: productData?.inventory,
                    ...(includeProductDetails ? {
                        title: productData?.title,
                        description: productData?.description,
                        categoryId: productData?.categoryId,
                        type: productData?.type,
                        media: productData?.media,
                        customizations: productData?.customizations,
                        specifications: productData?.specifications,
                        parentProductId: productData?.parentProductId,
                        groupingAttributes: productData?.groupingAttributes,
                    } : {}),
                    ...(includeProductDetails && productDetails.length > 0 ? {
                        productDetails: productDetails.find((product) => String(product?._id) === String(productData?._id)),
                    } : {}),
                },
            };
        });
    }
}
exports.default = new CartService();
