import { Types } from "mongoose";
import { Media } from "../../@types/media";
import Cart from "../../models/cart";
import { IProduct } from "../../models/products";
import ProductService from "./product";
import { CartItem } from "../../@types/cart";

class CartService {
    async addProduct(userId: string, productId: string, quantity: number, customizedMedia?: Media[]) {
        return await (new Cart({
            userId,
            productId,
            quantity,
            customizedMedia,
        }).save());
    }

    async removeProduct(userId: string, cartItemId: string) {
        return await Cart.deleteOne({ userId, _id: new Types.ObjectId(cartItemId), paymentId: { $exists: false } });
    }

    async updateProduct(userId: string, cartItemId: string, quantity?: number, addCustomizedMedia?: Media[], removeCustomizedMedia?: string[]) {
        const updatedRemoveCustomizedMedia = removeCustomizedMedia?.map((value) => new Types.ObjectId(value)) || [];
        const updatedAddCustomizedMedia = addCustomizedMedia?.map((value) => ({
            ...value,
            _id: new Types.ObjectId(),
        }));

        return await Cart.updateOne({ userId, _id: new Types.ObjectId(cartItemId), paymentId: { $exists: false } }, [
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

    async getCart(userId: string, includeProductInventory = false, includeProductTax = false): Promise<CartItem[]> {
        const cartItems = await Cart.find({ userId, paymentId: { $exists: false } }, {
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
            const {
                productId,
                ...restItem
            } = item;
            const quantity = restItem?.quantity ?? 0;
            const productData = (productId as unknown) as Partial<IProduct> & { _id?: string };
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

    async getCartByPaymentIdAndUserId(paymentId: string, userId: string, includeProductInventory = false, includeProductDetails = false) {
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

        const parentProductIds = cartItems.map((item) => (item?.productId as unknown as Partial<IProduct>)?.parentProductId).filter((id) => id !== null && id !== undefined);
        const productDetails = (parentProductIds.length > 0 && includeProductDetails) ? await ProductService.getProductsByIds(parentProductIds) : [];

        return cartItems.map((item) => {
            const {
                productId,
                ...restItem
            } = item;
            const productData = (productId as unknown) as Partial<IProduct> & { _id?: string };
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

export default new CartService();