import { Request, Response } from "express";
import { Types } from "mongoose";
import UserService from "../../../services/v1/auth";
import { getRazorpayOptions } from "../../../utils/payment";
import CartService from "../../../services/v1/cart";
import RazorpayService from "../../../services/v1/_razorpay";
import { PAYMENT_STATUS } from "../../../constants/payment";
import PaymentService from "../../../services/v1/payment";
import AddressService from "../../../services/v1/address";

class PaymentGatewayController {
    async createOrder(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        const userData = await UserService.getUserById(userId);
        const addressId = await AddressService.validateDefaultAddress(userId);

        const cartItems = await CartService.getCart(userId);
        const totalAmount = cartItems.reduce((acc, item) => acc + ((item?.productData?.priceDetails?.price || 0) * (item?.quantity || 0)), 0);

        const order = await RazorpayService.createOrder({
            amount: totalAmount * 100,
            currency: 'INR',
            notes: {
                userId,
            },
        });

        const payment = await PaymentService.createPayment(userId, totalAmount, 'INR', PAYMENT_STATUS.PENDING, String(addressId), order?.id);

        const options = getRazorpayOptions({
            amount: totalAmount * 100,
            currency: 'INR',
            orderId: order?.id,
            userDetails: {
                email: userData?.email || '',
            },
        });

        await CartService.attachPaymentId(userId, String(payment?._id));

        res.status(200).json({
            options,
            paymentId: payment?._id,
        });
    }
}

export default new PaymentGatewayController();