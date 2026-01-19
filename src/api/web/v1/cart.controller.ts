import { Request, Response } from "express";

import { AddToCartValidation, UpdateCartItemValidation } from "./validations/cart";
import CartService from "../../../services/v1/cart";
import { Types } from "mongoose";
import ProductService from "../../../services/v1/product";
import DesignService from "../../../services/v1/design";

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
        const { productId, quantity } = validate.data;

        const productInventory = await ProductService.getProductInventory([productId]);

        if (typeof productInventory !== 'object' || !productInventory[String(productId)]) return res.status(400).json({
            message: 'Product not found',
        });

        if (productInventory[String(productId)] < quantity) {
            return res.status(400).json({
                message: 'Product out of stock',
            });
        }

        const design = await DesignService.getDesignByProductIdAndUserId(productId, userId);
        if (!design) {
            return res.status(400).json({
                message: 'Design not found',
            });
        }

        const designId = design?._id;
        if (!designId || !Types.ObjectId.isValid(designId)) {
            return res.status(400).json({
                message: 'Invalid design ID',
            });
        }

        await CartService.addProduct(userId, productId, String(designId), quantity);
        await DesignService.lockDesign(String(designId));

        res.status(200).json({
            message: 'Item added to cart successfully',
        });
    }

    async removeFromCart(req: Request, res: Response) {
        const userId = req.user?._id;
        const cartItemId = req.params?.cartItemId;

        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        if (!cartItemId || !Types.ObjectId.isValid(cartItemId)) {
            return res.status(400).json({
                message: 'Invalid product ID',
            });
        }

        const cartItem = await CartService.getCartItemById(cartItemId);
        if (cartItem) {
            await DesignService.deleteDesign(String(cartItem?.designId));
            await CartService.removeProduct(userId, cartItemId);
        }

        res.status(200).json({
            message: 'Item removed from cart successfully',
        });
    }

    async updateCartItem(req: Request, res: Response) {
        const userId = req.user?._id;
        const cartItemId = req.params?.cartItemId;

        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        if (!cartItemId || !Types.ObjectId.isValid(cartItemId)) {
            return res.status(400).json({
                message: 'Invalid cart item ID',
            });
        }

        const validate = UpdateCartItemValidation.safeParse(req.body);

        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { quantity } = validate.data;

        await CartService.updateProduct(userId, cartItemId, quantity);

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

        const cart = await CartService.getCart(userId, true, true);
        res.status(200).json({
            message: 'Cart retrieved successfully',
            data: cart,
        });
    }
}

export default new CartController();