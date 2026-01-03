import { Request, Response } from "express";
import PaymentService from "../../../services/v1/payment";
import { PAYMENT_STATUS } from "../../../constants/payment";
import ProductService from "../../../services/v1/product";
import CartService from "../../../services/v1/cart";

class PaymentGatewayWebhook {
    async handleWebhook(req: Request, res: Response) {
        const payload = JSON.parse(req.body);
        const event = payload.event;

        switch (event) {
            case 'order.paid': {
                const orderId = payload?.payload?.order?.id;
                const status = payload?.payload?.order?.status;
                const paymentId = payload?.payload?.payment?.id;

                if (paymentId && orderId) {
                    if (status === 'paid') {
                        const paymentData = await PaymentService.updatePaymentStatus(orderId, PAYMENT_STATUS.PAID);
                        const dbPaymentId = paymentData?._id;
                        if (dbPaymentId) {
                            const userId = paymentData?.userId;
                            const cartItems = await CartService.getCart(String(userId));
                            if (cartItems.length > 0) {
                                for (const cartItem of cartItems) {
                                    const productId = cartItem?.productId;
                                    const quantity = cartItem?.quantity;
                                    if (productId && quantity) {
                                        await ProductService.updateProductInventory(String(productId), quantity);
                                    }
                                }
                                await CartService.attachPaymentId(String(userId), String(dbPaymentId));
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
}

export default new PaymentGatewayWebhook();