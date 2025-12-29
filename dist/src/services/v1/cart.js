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
        return await cart_1.default.deleteOne({ userId, productId });
    }
    async updateProduct(userId, productId, quantity, addCustomizedMedia, removeCustomizedMedia) {
        const updatedRemoveCustomizedMedia = removeCustomizedMedia?.map((value) => new mongoose_1.Types.ObjectId(value)) || [];
        const updatedAddCustomizedMedia = addCustomizedMedia?.map((value) => ({
            ...value,
            _id: new mongoose_1.Types.ObjectId(),
        }));
        return await cart_1.default.updateOne({ userId, productId }, [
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
    async getCart(userId) {
        return await cart_1.default.find({ userId }).populate('productId', {
            title: 1,
            media: {
                $slice: 1,
            },
            priceDetails: 1,
        }).projection({
            _id: 1,
            productId: 1,
            quantity: 1,
            customizedMedia: 1,
            createdAt: 1,
            updatedAt: 1,
        }).lean();
    }
}
exports.default = new CartService();
