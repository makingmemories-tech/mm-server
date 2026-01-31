"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const order_1 = __importDefault(require("../../models/order"));
class OrderService {
    async createOrder(userId, paymentId, addressId, priceDetails, totalItems, appliedCouponId, appliedPromoCodeId) {
        return await (new order_1.default({
            userId,
            paymentId,
            addressId,
            priceDetails,
            totalItems,
            appliedCouponId,
            appliedPromoCodeId,
        }).save());
    }
    async getOrders(userId, page, limit) {
        return await order_1.default.paginate({
            userId,
        }, {
            page,
            limit,
            lean: true,
            sort: {
                createdAt: -1,
            },
            projection: {
                userId: 1,
                paymentId: 1,
                addressId: 1,
                priceDetails: 1,
                totalItems: 1,
                createdAt: 1,
                shippingLink: 1,
                refundStatus: 1,
                refundAmount: 1,
            },
        });
    }
    async getOrderById(orderId) {
        return await order_1.default.findById(orderId).lean();
    }
    async getAllOrders(page, limit, userId) {
        return await order_1.default.paginate({
            ...(userId ? { userId } : {}),
        }, {
            page,
            limit,
            lean: true,
            sort: {
                createdAt: -1,
            },
        });
    }
    async updateShippingLink(orderId, shippingLink) {
        const updatedOrder = await order_1.default.updateOne({ _id: orderId }, {
            $set: {
                shippingLink,
            },
        });
        if (updatedOrder.modifiedCount === 0)
            throw new Error('Failed to update shipping link');
    }
    async updateRefundStatusByPaymentId(paymentId, refundStatus, refundAmount) {
        return await order_1.default.updateOne({
            paymentId
        }, {
            $set: {
                refundStatus,
                refundAmount,
            },
        });
    }
    async getOrderDetailsById(orderId) {
        const order = await order_1.default.findById(orderId).populate('addressId').lean();
        return order;
    }
    async validateAddressIdReference(addressId) {
        return await order_1.default.exists({ addressId });
    }
}
exports.default = new OrderService();
