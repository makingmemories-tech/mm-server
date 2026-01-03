"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const cart_1 = __importDefault(require("../../models/cart"));
class CartService {
    async addProduct(userId, productId, quantity, customizedMedia) {
        return await (new cart_1.default({
            userId,
            productId,
            quantity,
            customizedMedia,
        }).save());
    }
    async removeProduct(userId, productId) {
        return await cart_1.default.deleteOne({ userId, productId, paymentId: { $exists: false } });
    }
    async updateProduct(userId, productId, quantity, addCustomizedMedia, removeCustomizedMedia) {
        const updatedRemoveCustomizedMedia = removeCustomizedMedia?.map((value) => new mongoose_1.Types.ObjectId(value)) || [];
        const updatedAddCustomizedMedia = addCustomizedMedia?.map((value) => ({
            ...value,
            _id: new mongoose_1.Types.ObjectId(),
        }));
        return await cart_1.default.updateOne({ userId, productId, paymentId: { $exists: false } }, [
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
    async getCart(userId, includeProductInventory = false) {
        const cartItems = await cart_1.default.find({ userId, paymentId: { $exists: false } }, {
            userId: 1,
            productId: 1,
            quantity: 1,
            customizedMedia: 1,
            createdAt: 1,
            updatedAt: 1,
        }).populate('productId', {
            _id: 1,
            priceDetails: 1,
            ...(includeProductInventory ? {
                inventory: 1,
            } : {}),
        }).lean();
        return cartItems.map((item) => {
            const productData = item?.productId;
            return {
                ...item,
                productData: {
                    _id: productData?._id,
                    priceDetails: productData?.priceDetails,
                    inventory: productData?.inventory,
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
    async getCartByPaymentIdAndUserId(paymentId, userId, includeProductInventory = false) {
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
            ...(includeProductInventory ? {
                inventory: 1,
            } : {}),
        }).lean();
        return cartItems.map((item) => {
            const productData = item?.productId;
            return {
                ...item,
                productData: {
                    _id: productData?._id,
                    priceDetails: productData?.priceDetails,
                    inventory: productData?.inventory,
                },
            };
        });
    }
}
exports.default = new CartService();
