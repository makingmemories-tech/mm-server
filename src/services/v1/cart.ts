import { Types } from "mongoose";
import Cart from "../../models/cart";
import { IProduct } from "../../models/products";
import ProductService from "./product";
import { CartItem } from "../../@types/cart";
import { IDesign } from "../../models/designs";

class CartService {
    async addProduct(userId: string, productId: string, designId: string, quantity: number) {
        return await (new Cart({
            userId,
            productId,
            designId,
            quantity,
        }).save());
    }

    async removeProduct(userId: string, cartItemId: string) {
        return await Cart.deleteOne({ userId, _id: new Types.ObjectId(cartItemId), paymentId: { $exists: false } });
    }

    async updateProduct(userId: string, cartItemId: string, quantity?: number) {
        return await Cart.updateOne({ userId, _id: new Types.ObjectId(cartItemId), paymentId: { $exists: false } }, [
            {
                $set: {
                    quantity,
                },
            },
        ]);
    }

    async getCart(userId: string, includeProductInventory = false, includeProductTax = false): Promise<CartItem[]> {
        const cartItems = await Cart.find({ userId, paymentId: { $exists: false } }, {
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
            const {
                productId,
                designId,
                ...restItem
            } = item;
            const quantity = restItem?.quantity ?? 0;
            const productData = (productId as unknown) as Partial<IProduct> & { _id?: string };
            const designData = (designId as unknown) as Partial<IDesign> & { _id?: string };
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

    async duplicateCartWithPaymentId(userId: string, paymentId: string) {
        const cartItems = await Cart.find({ userId, paymentId: { $exists: false } }).lean();
        return await Cart.insertMany(cartItems.map((item) => ({
            userId: item?.userId,
            productId: item?.productId,
            designId: item?.designId,
            quantity: item?.quantity,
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

    async getCartByPaymentIdAndUserId(paymentId: string, userId: string, includeProductInventory = false, includeProductDetails = false, includeDesignLayers = false) {
        const cartItems = await Cart.find({ paymentId, userId }, {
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

        const parentProductIds = cartItems.map((item) => (item?.productId as unknown as Partial<IProduct>)?.parentProductId).filter((id) => id !== null && id !== undefined);
        const productDetails = (parentProductIds.length > 0 && includeProductDetails) ? await ProductService.getProductsByIds(parentProductIds) : [];

        return cartItems.map((item) => {
            const { productId, designId, ...restItem } = item
            const product = productId as unknown as Partial<IProduct> & { _id?: any }
            const design = designId as unknown as Partial<IDesign> & { _id?: any }
            const productIdStr = String(product?._id || '')
            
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
                            : { layersCount: design.layers?.length ?? 0 }
                        ),
                    },
                }),
            }
        })
    }

    async getCartItemById(cartItemId: string) {
        return await Cart.findById(cartItemId).lean();
    }
}

export default new CartService();