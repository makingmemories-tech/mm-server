import { Request, Response } from "express";

import { AddToCartValidation, UpdateCartItemValidation } from "./validations/cart";
import CartService from "../../../services/v1/cart";
import { Types } from "mongoose";
import ProductService from "../../../services/v1/product";

class CartController {
    async addToCart(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        const validate = AddToCartValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { productId, quantity, customizedMedia } = validate.data;

        const productInventory = await ProductService.getProductInventory([productId]);

        if (typeof productInventory !== 'object' || !productInventory[String(productId)]) return res.status(400).json({
            message: 'Product not found',
        });

        if (productInventory[String(productId)] < quantity) {
            return res.status(400).json({
                message: 'Product out of stock',
            });
        }

        await CartService.addProduct(userId, productId, quantity, customizedMedia);

        res.status(200).json({
            message: 'Item added to cart successfully',
        });
    }

    async removeFromCart(req: Request, res: Response) {
        const userId = req.user?._id;
        const productId = req.params?.productId;

        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        if (!productId || !Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: 'Invalid product ID',
            });
        }

        await CartService.removeProduct(userId, productId);

        res.status(200).json({
            message: 'Item removed from cart successfully',
        });
    }

    async updateCartItem(req: Request, res: Response) {
        const userId = req.user?._id;
        const productId = req.params?.productId;

        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        if (!productId || !Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: 'Invalid product ID',
            });
        }

        const validate = UpdateCartItemValidation.safeParse(req.body);

        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { quantity, addCustomizedMedia, removeCustomizedMedia } = validate.data;
        
        if (quantity && quantity > 0) {
            const productInventory = await ProductService.getProductInventory([productId]);

            if (typeof productInventory !== 'object' || !productInventory[String(productId)]) return res.status(400).json({
                message: 'Product not found',
            });
    
            if (productInventory[String(productId)] < quantity) {
                return res.status(400).json({
                    message: 'Product out of stock',
                });
            }
        }

        await CartService.updateProduct(userId, productId, quantity, addCustomizedMedia, removeCustomizedMedia);

        res.status(200).json({
            message: 'Cart item updated successfully',
        });
    }

    async getCart(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        const cart = await CartService.getCart(userId, true);
        res.status(200).json({
            message: 'Cart retrieved successfully',
            data: cart,
        });
    }
}

export default new CartController();