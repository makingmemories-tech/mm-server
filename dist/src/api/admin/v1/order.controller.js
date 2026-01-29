"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const order_1 = __importDefault(require("../../../services/v1/order"));
const cart_1 = __importDefault(require("../../../services/v1/cart"));
const mongoose_1 = require("mongoose");
class OrderController {
    async getOrders(req, res) {
        const { page = 1, limit = 10, userId } = req.query || {};
        if (userId && (typeof userId !== 'string' || !mongoose_1.Types.ObjectId.isValid(userId))) {
            return res.status(400).json({
                message: 'Invalid user ID',
            });
        }
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (isNaN(pageNumber) || isNaN(limitNumber)) {
            return res.status(400).json({
                message: 'Invalid page or limit',
            });
        }
        const response = await order_1.default.getAllOrders(pageNumber, limitNumber, userId);
        res.status(200).json({
            message: 'Orders fetched successfully',
            data: response?.data,
            pagination: response?.paginator,
        });
    }
    async getOrderDetails(req, res) {
        const { orderId } = req.params;
        if (!orderId || !mongoose_1.Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                message: 'Invalid order ID',
            });
        }
        const order = await order_1.default.getOrderDetailsById(orderId);
        if (!order) {
            return res.status(404).json({
                message: 'Order not found',
            });
        }
        const cartItems = await cart_1.default.getCartByPaymentIdAndUserId(order.paymentId, order.userId, false, true, true);
        res.status(200).json({
            message: 'Order details fetched successfully',
            data: {
                ...order,
                cartItems,
            },
        });
    }
    async updateShippingLink(req, res) {
        const { orderId } = req.params;
        if (!orderId || !mongoose_1.Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                message: 'Invalid order ID',
            });
        }
        const { shippingLink } = req.body;
        await order_1.default.updateShippingLink(orderId, shippingLink);
        res.status(200).json({
            message: 'Shipping link updated successfully',
        });
    }
}
exports.default = new OrderController();
