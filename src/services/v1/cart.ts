import { Types } from "mongoose";
import { Media } from "../../@types/media";
import Cart from "../../models/cart";

class CartService {
    async addProduct(userId: string, productId: string, quantity: number, customizedMedia?: Media[]) {
        return await (new Cart({
            userId,
            productId,
            quantity,
            customizedMedia,
        }).save());
    }

    async removeProduct(userId: string, productId: string) {
        return await Cart.deleteOne({ userId, productId });
    }

    async updateProduct(userId: string, productId: string, quantity?: number, addCustomizedMedia?: Media[], removeCustomizedMedia?: string[]) {
        const updatedRemoveCustomizedMedia = removeCustomizedMedia?.map((value) => new Types.ObjectId(value)) || [];
        const updatedAddCustomizedMedia = addCustomizedMedia?.map((value) => ({
            ...value,
            _id: new Types.ObjectId(),
        }));

        return await Cart.updateOne({ userId, productId }, [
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

    async getCart(userId: string) {
        return await Cart.find({ userId }).populate('productId', {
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

export default new CartService();