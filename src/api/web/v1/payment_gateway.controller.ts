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
import CouponService from "../../../services/v1/coupon";
import PromoCodeService from "../../../services/v1/promo_codes";

class PaymentGatewayController {
    async createOrder(req: Request, res: Response) {
        const { appliedPromoCodeId } = req.query || {};
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        if (appliedPromoCodeId) {
            if (typeof appliedPromoCodeId !== 'string') {
                return res.status(400).json({
                    message: 'Applied promo code ID must be a string',
                });
            }
            if (!Types.ObjectId.isValid(appliedPromoCodeId)) {
                return res.status(400).json({
                    message: 'Invalid applied promo code ID',
                });
            }
        }

        const userData = await UserService.getUserById(userId);
        const addressId = await AddressService.validateDefaultAddress(userId);

        const cartItems = await CartService.getCart(userId, true, true);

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
                if (!item.productData?._id) return false;
                const inventory = productInventory[String(item.productData?._id)];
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

        
        let totalAmount = cartItems.reduce((acc, item) => {
            const price = item?.productData?.priceDetails?.price || 0;
            const tax = item?.productData?.tax?.taxValue || 0;
            const perLayerPrice = item?.productData?.perLayerPriceDetails?.price || 0;
            const totalPerLayerPrice = perLayerPrice * (item?.designData?.layersCount || 0);
            const totalPrice = price + (price * (tax / 100)) + totalPerLayerPrice;
            return acc + (totalPrice * (item?.quantity || 0));
        }, 0);

        let appliedCouponData = undefined;
        if (appliedPromoCodeId) {
            const promoCodeData = await PromoCodeService.validatePromoCodeById(appliedPromoCodeId);
            if (!promoCodeData) {
                return res.status(400).json({
                    message: 'Invalid applied promo code',
                });
            }

            const couponData = await CouponService.validateCoupon(String(promoCodeData.couponId), userId, cartItems);
            if (!couponData) {
                return res.status(400).json({
                    message: 'Invalid applied coupon',
                });
            }

            const { coupon } = couponData;
            const discountedPrice = CouponService.calculateDiscount({
                discountType: coupon.discountType?.toString(),
                value: Number(coupon.value),
                maxDiscount: coupon.maxDiscount ? Number(coupon.maxDiscount) : undefined,
            }, totalAmount);
            totalAmount = totalAmount - discountedPrice;
            appliedCouponData = {
                appliedCouponId: String(promoCodeData.couponId),
                appliedPromoCodeId: String(promoCodeData._id),
            };
        }
        
        const currencyCode = 'INR';
        const currencySymbol = getSymbolFromCurrency(currencyCode);

        if (!currencySymbol) {
            return res.status(400).json({
                message: 'Invalid currency code',
            });
        }

        // Starting the process after the validation
        const order = await RazorpayService.createOrder({
            amount: Math.ceil(totalAmount * 100),
            currency: 'INR',
            notes: {
                userId,
            },
        });
        
        const payment = await PaymentService.createPayment(userId, {
            price: totalAmount,
            currencyCode,
            currencySymbol,
        }, PAYMENT_STATUS.PENDING, String(addressId), order?.id, appliedCouponData);
        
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