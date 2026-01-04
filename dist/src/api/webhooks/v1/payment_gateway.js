"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const payment_1 = __importDefault(require("../../../services/v1/payment"));
const product_1 = __importDefault(require("../../../services/v1/product"));
const cart_1 = __importDefault(require("../../../services/v1/cart"));
const order_1 = __importDefault(require("../../../services/v1/order"));
class PaymentGatewayWebhook {
    async handleWebhook(req, res) {
        try {
            const payload = JSON.parse(req.body);
            const event = payload.event;
            switch (event) {
                case 'order.paid': {
                    const orderId = payload?.payload?.order?.entity?.id;
                    const status = payload?.payload?.order?.entity?.status;
                    const paymentId = payload?.payload?.payment?.entity?.id;
                    if (paymentId && orderId) {
                        if (status === 'paid') {
                            const paymentData = await payment_1.default.markPaymentAsPaid(orderId);
                            if (paymentData) {
                                const dbPaymentId = paymentData?._id;
                                if (dbPaymentId) {
                                    const userId = paymentData?.userId;
                                    const cartItems = await cart_1.default.getCartByPaymentIdAndUserId(String(dbPaymentId), String(userId));
                                    if (cartItems.length > 0) {
                                        const productData = cartItems.map((item) => ((item?.productData?._id && item?.quantity) ? {
                                            productId: item?.productData?._id,
                                            quantity: item?.quantity,
                                        } : null)).filter((item) => item !== null);
                                        if (productData.length === cartItems.length) {
                                            await product_1.default.bulkUpdateProductInventory(productData);
                                            await order_1.default.createOrder(String(userId), String(dbPaymentId), String(paymentData?.addressId), paymentData?.priceDetails, productData.length, paymentData?.appliedCouponId ? String(paymentData?.appliedCouponId) : undefined, paymentData?.appliedPromoCodeId ? String(paymentData?.appliedPromoCodeId) : undefined);
                                        }
                                    }
                                }
                            }
                        }
                    }
                    break;
                }
            }
            res.status(200).json({
                message: 'Webhook received',
            });
        }
        catch {
            res.status(500).json({
                message: 'Internal server error',
            });
        }
    }
}
exports.default = new PaymentGatewayWebhook();
