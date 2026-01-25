"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const payment_1 = __importDefault(require("../../../services/v1/payment"));
const product_1 = __importDefault(require("../../../services/v1/product"));
const cart_1 = __importDefault(require("../../../services/v1/cart"));
const order_1 = __importDefault(require("../../../services/v1/order"));
const order_2 = require("../../../constants/order");
class PaymentGatewayWebhook {
    async handleWebhook(req, res) {
        try {
            const payload = JSON.parse(req.body);
            const event = payload.event;
            switch (event) {
                case 'payment.captured':
                case 'order.paid': {
                    let orderId = payload?.payload?.order?.entity?.id;
                    let status = payload?.payload?.order?.entity?.status;
                    let paymentId = payload?.payload?.payment?.entity?.id;
                    if (event === 'payment.captured') {
                        orderId = payload?.payload?.payment?.entity?.order_id;
                        paymentId = payload?.payload?.payment?.entity?.id;
                        status = 'paid';
                    }
                    if (paymentId && orderId) {
                        if (status === 'paid') {
                            const paymentData = await payment_1.default.markPaymentAsPaid(orderId, paymentId);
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
                case 'refund.processed': {
                    // const paymentId = payload?.payload?.refund?.entity?.payment_id;
                    const amount = (payload?.payload?.refund?.entity?.amount || 0) / 100;
                    const status = payload?.payload?.refund?.entity?.status;
                    const orderId = payload?.payload?.payment?.entity?.order_id;
                    if (status === 'processed' && orderId) {
                        const paymentData = await payment_1.default.getPaymentByRazorpayOrderId(orderId);
                        if (paymentData) {
                            const dbPaymentId = paymentData?._id;
                            if (dbPaymentId) {
                                await order_1.default.updateRefundStatusByPaymentId(String(dbPaymentId), order_2.ORDER_REFUND_STATUS.COMPLETED, amount);
                            }
                        }
                    }
                    break;
                }
                case 'refund.failed': {
                    const orderId = payload?.payload?.payment?.entity?.order_id;
                    const status = payload?.payload?.refund?.entity?.status;
                    if (status === 'failed' && orderId) {
                        const paymentData = await payment_1.default.getPaymentByRazorpayOrderId(orderId);
                        if (paymentData) {
                            const dbPaymentId = paymentData?._id;
                            if (dbPaymentId) {
                                await order_1.default.updateRefundStatusByPaymentId(String(dbPaymentId), order_2.ORDER_REFUND_STATUS.FAILED);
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
