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

    async getOrders(userId: string, skip: number, limit: number) {
        return await Orders.paginate({
            userId,
        }, {
            skip,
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
            },
        });
    }

    async getOrderById(orderId: string) {
        return await Orders.findById(orderId).lean();
    }
}

export default new OrderService();