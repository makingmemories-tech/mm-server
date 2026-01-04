import { Request, Response } from "express";
import PaymentService from "../../../services/v1/payment";
import ProductService from "../../../services/v1/product";
import CartService from "../../../services/v1/cart";
import OrderService from "../../../services/v1/order";
import { Pricing } from "../../../@types/pricing";

class PaymentGatewayWebhook {
    async handleWebhook(req: Request, res: Response) {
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
                            const paymentData = await PaymentService.markPaymentAsPaid(orderId);
                            if (paymentData) {
                                const dbPaymentId = paymentData?._id;
                                if (dbPaymentId) {
                                    const userId = paymentData?.userId;
                                    const cartItems = await CartService.getCartByPaymentIdAndUserId(String(dbPaymentId), String(userId));
                                    if (cartItems.length > 0) {
                                        const productData = cartItems.map((item) => ((
                                            item?.productData?._id && item?.quantity
                                        ) ? {
                                            productId: item?.productData?._id,
                                            quantity: item?.quantity,
                                        } : null)).filter((item) => item !== null);
                                        if (productData.length === cartItems.length) {
                                            await ProductService.bulkUpdateProductInventory(productData);
                                            await OrderService.createOrder(
                                                String(userId),
                                                String(dbPaymentId),
                                                String(paymentData?.addressId),
                                                paymentData?.priceDetails as Pricing,
                                                productData.length,
                                                paymentData?.appliedCouponId ? String(paymentData?.appliedCouponId) : undefined,
                                                paymentData?.appliedPromoCodeId ? String(paymentData?.appliedPromoCodeId) : undefined,
                                            );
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
        } catch {
            res.status(500).json({
                message: 'Internal server error',
            });
        }
    }
}

export default new PaymentGatewayWebhook();