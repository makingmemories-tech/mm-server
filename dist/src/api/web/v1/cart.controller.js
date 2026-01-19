"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cart_1 = require("./validations/cart");
const cart_2 = __importDefault(require("../../../services/v1/cart"));
const mongoose_1 = require("mongoose");
const product_1 = __importDefault(require("../../../services/v1/product"));
const design_1 = __importDefault(require("../../../services/v1/design"));
class CartController {
    async addToCart(req, res) {
        const userId = req.user?._id;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        const validate = cart_1.AddToCartValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { productId, quantity } = validate.data;
        const productInventory = await product_1.default.getProductInventory([productId]);
        if (typeof productInventory !== 'object' || !productInventory[String(productId)])
            return res.status(400).json({
                message: 'Product not found',
            });
        if (productInventory[String(productId)] < quantity) {
            return res.status(400).json({
                message: 'Product out of stock',
            });
        }
        const design = await design_1.default.getDesignByProductIdAndUserId(productId, userId);
        if (!design) {
            return res.status(400).json({
                message: 'Design not found',
            });
        }
        const designId = design?._id;
        if (!designId || !mongoose_1.Types.ObjectId.isValid(designId)) {
            return res.status(400).json({
                message: 'Invalid design ID',
            });
        }
        await cart_2.default.addProduct(userId, productId, String(designId), quantity);
        await design_1.default.lockDesign(String(designId));
        res.status(200).json({
            message: 'Item added to cart successfully',
        });
    }
    async removeFromCart(req, res) {
        const userId = req.user?._id;
        const cartItemId = req.params?.cartItemId;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        if (!cartItemId || !mongoose_1.Types.ObjectId.isValid(cartItemId)) {
            return res.status(400).json({
                message: 'Invalid product ID',
            });
        }
        const cartItem = await cart_2.default.getCartItemById(cartItemId);
        if (cartItem) {
            await design_1.default.deleteDesign(String(cartItem?.designId));
            await cart_2.default.removeProduct(userId, cartItemId);
        }
        res.status(200).json({
            message: 'Item removed from cart successfully',
        });
    }
    async updateCartItem(req, res) {
        const userId = req.user?._id;
        const cartItemId = req.params?.cartItemId;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        if (!cartItemId || !mongoose_1.Types.ObjectId.isValid(cartItemId)) {
            return res.status(400).json({
                message: 'Invalid cart item ID',
            });
        }
        const validate = cart_1.UpdateCartItemValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { quantity } = validate.data;
        await cart_2.default.updateProduct(userId, cartItemId, quantity);
        res.status(200).json({
            message: 'Cart item updated successfully',
        });
    }
    async getCart(req, res) {
        const userId = req.user?._id;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        const cart = await cart_2.default.getCart(userId, true, true);
        res.status(200).json({
            message: 'Cart retrieved successfully',
            data: cart,
        });
    }
}
exports.default = new CartController();
