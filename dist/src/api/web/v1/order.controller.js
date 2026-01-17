"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const order_1 = __importDefault(require("../../../services/v1/order"));
const cart_1 = __importDefault(require("../../../services/v1/cart"));
class OrderController {
    async getOrders(req, res) {
        const userId = req.user?._id;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        let { limit = 15, page = 1, } = req.query || {};
        // const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50)
            limit = 50;
        const orders = await order_1.default.getOrders(userId, Number(page), Number(limit) + 1);
        res.status(200).json({
            data: orders?.data,
            pagination: orders?.paginator,
        });
    }
    async getAssociatedProducts(req, res) {
        const { orderId } = req.params;
        if (!orderId || !mongoose_1.Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                message: 'Invalid order ID',
            });
        }
        const order = await order_1.default.getOrderById(orderId);
        if (!order) {
            return res.status(404).json({
                message: 'Order not found',
            });
        }
        const products = await cart_1.default.getCartByPaymentIdAndUserId(order?.paymentId, order?.userId, true, true);
        res.status(200).json({
            data: products,
        });
    }
}
exports.default = new OrderController();
