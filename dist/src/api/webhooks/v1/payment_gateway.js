"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const payment_1 = __importDefault(require("../../../services/v1/payment"));
const payment_2 = require("../../../constants/payment");
const product_1 = __importDefault(require("../../../services/v1/product"));
const cart_1 = __importDefault(require("../../../services/v1/cart"));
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
                            const paymentData = await payment_1.default.updatePaymentStatus(orderId, payment_2.PAYMENT_STATUS.PAID);
                            const dbPaymentId = paymentData?._id;
                            if (dbPaymentId) {
                                const userId = paymentData?.userId;
                                const cartItems = await cart_1.default.getCart(String(userId));
                                if (cartItems.length > 0) {
                                    for (const cartItem of cartItems) {
                                        const productId = cartItem?.productData?._id;
                                        const quantity = cartItem?.quantity;
                                        if (productId && quantity) {
                                            await product_1.default.updateProductInventory(String(productId), quantity);
                                        }
                                    }
                                    await cart_1.default.attachPaymentId(String(userId), String(dbPaymentId));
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
