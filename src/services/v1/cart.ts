import { Types } from "mongoose";
import { Media } from "../../@types/media";
import Cart from "../../models/cart";
import { IProduct } from "../../models/products";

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
        return await Cart.deleteOne({ userId, productId, paymentId: { $exists: false } });
    }

    async updateProduct(userId: string, productId: string, quantity?: number, addCustomizedMedia?: Media[], removeCustomizedMedia?: string[]) {
        const updatedRemoveCustomizedMedia = removeCustomizedMedia?.map((value) => new Types.ObjectId(value)) || [];
        const updatedAddCustomizedMedia = addCustomizedMedia?.map((value) => ({
            ...value,
            _id: new Types.ObjectId(),
        }));

        return await Cart.updateOne({ userId, productId, paymentId: { $exists: false } }, [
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

    async getCart(userId: string, includeProductInventory = false) {
        const cartItems = await Cart.find({ userId, paymentId: { $exists: false } }, {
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
            const productData = (item?.productId as unknown) as Partial<IProduct> & { _id?: string };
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

    async duplicateCartWithPaymentId(userId: string, paymentId: string) {
        const cartItems = await Cart.find({ userId, paymentId: { $exists: false } }).lean();
        return await Cart.insertMany(cartItems.map((item) => ({
            userId: item?.userId,
            productId: item?.productId,
            quantity: item?.quantity,
            customizedMedia: item?.customizedMedia,
            paymentId,
        })));
    }

    async attachPaymentId(userId: string, paymentId: string) {
        return await Cart.updateMany({ userId, paymentId: { $exists: false } }, {
            $set: {
                paymentId,
            },
        });
    }

    async detachPaymentId(userId: string, paymentId: string) {
        return await Cart.updateMany({ userId, paymentId }, {
            $unset: {
                paymentId: "",
            },
        });
    }

    async getCartByPaymentIdAndUserId(paymentId: string, userId: string, includeProductInventory = false) {
        const cartItems = await Cart.find({ paymentId, userId }, {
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
            const productData = (item?.productId as unknown) as Partial<IProduct> & { _id?: string };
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

export default new CartService();