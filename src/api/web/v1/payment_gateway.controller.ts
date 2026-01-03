import { Request, Response } from "express";
import { Types } from "mongoose";
import UserService from "../../../services/v1/auth";
import { getRazorpayOptions } from "../../../utils/payment";
import CartService from "../../../services/v1/cart";
import RazorpayService from "../../../services/v1/_razorpay";
import { PAYMENT_STATUS } from "../../../constants/payment";
import PaymentService from "../../../services/v1/payment";
import AddressService from "../../../services/v1/address";
import ProductService from "../../../services/v1/product";
import getSymbolFromCurrency from 'currency-symbol-map';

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

        if (cartItems.length === 0) {
            return res.status(400).json({
                message: 'No products in cart',
            });
        }

        if (!cartItems.every((item) => item?.productData?._id)) {
            return res.status(400).json({
                message: 'Some products are not available',
            });
        }

        const productIds = cartItems.map((item) => item?.productData?._id).filter((item) => item !== undefined);
        const productInventory = await ProductService.getProductInventory(productIds);

        if (typeof productInventory !== 'object') {
            return res.status(400).json({
                message: 'Product not found',
            });
        }

        if (
            !cartItems.every((item) => {
                const inventory = productInventory[String(item.productData._id)];
                return (
                  typeof item.quantity === 'number' &&
                  item.quantity > 0 &&
                  typeof inventory === 'number' &&
                  inventory >= item.quantity
                );
            })
        ) {
            return res.status(400).json({
                message: 'Some products are out of stock',
            });
        }

        
        const totalAmount = cartItems.reduce((acc, item) => acc + ((item?.productData?.priceDetails?.price || 0) * (item?.quantity || 0)), 0);
        
        const currencyCode = 'INR';
        const currencySymbol = getSymbolFromCurrency(currencyCode);

        if (!currencySymbol) {
            return res.status(400).json({
                message: 'Invalid currency code',
            });
        }

        const order = await RazorpayService.createOrder({
            amount: totalAmount * 100,
            currency: 'INR',
            notes: {
                userId,
            },
        });
        
        const payment = await PaymentService.createPayment(userId, {
            price: totalAmount,
            currencyCode,
            currencySymbol,
        }, PAYMENT_STATUS.PENDING, String(addressId), order?.id);
        
        await CartService.duplicateCartWithPaymentId(userId, String(payment?._id));

        const options = getRazorpayOptions({
            amount: totalAmount * 100,
            currency: 'INR',
            orderId: order?.id,
            userDetails: {
                email: userData?.email || '',
            },
        });

        res.status(200).json({
            options,
            paymentId: payment?._id,
        });
    }
}

export default new PaymentGatewayController();