import { Pricing } from "../../@types/pricing";
import Orders from "../../models/order";

class OrderService {
    async createOrder(userId: string, paymentId: string, addressId: string, priceDetails: Pricing, totalItems: number, appliedCouponId?: string, appliedPromoCodeId?: string) {
        return await (new Orders({
            userId,
            paymentId,
            addressId,
            priceDetails,
            totalItems,
            appliedCouponId,
            appliedPromoCodeId,
        }).save());
    }

    async getOrders(userId: string, page: number, limit: number) {
        return await Orders.paginate({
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

    async getOrderById(orderId: string) {
        return await Orders.findById(orderId).lean();
    }

    async getAllOrders(page: number, limit: number, userId?: string) {
        return await Orders.paginate({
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

    async updateShippingLink(orderId: string, shippingLink: string) {
        const updatedOrder = await Orders.updateOne({ _id: orderId }, {
            $set: {
                shippingLink,
            },
        });
        if (updatedOrder.modifiedCount === 0) throw new Error('Failed to update shipping link');
    }

    async updateRefundStatusByPaymentId(paymentId: string, refundStatus: string, refundAmount?: number) {
        return await Orders.updateOne({
            paymentId
        }, {
            $set: {
                refundStatus,
                refundAmount,
            },
        });
    }

    async getOrderDetailsById(orderId: string) {
        const order = await Orders.findById(orderId).populate('addressId').lean();
        return order;
    }

    async validateAddressIdReference(addressId: string) {
        return await Orders.exists({ addressId });
    }
}

export default new OrderService();