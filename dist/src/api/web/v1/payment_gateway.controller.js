"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const auth_1 = __importDefault(require("../../../services/v1/auth"));
const payment_1 = require("../../../utils/payment");
const cart_1 = __importDefault(require("../../../services/v1/cart"));
const _razorpay_1 = __importDefault(require("../../../services/v1/_razorpay"));
const payment_2 = require("../../../constants/payment");
const payment_3 = __importDefault(require("../../../services/v1/payment"));
const address_1 = __importDefault(require("../../../services/v1/address"));
const product_1 = __importDefault(require("../../../services/v1/product"));
const currency_symbol_map_1 = __importDefault(require("currency-symbol-map"));
const coupon_1 = __importDefault(require("../../../services/v1/coupon"));
const promo_codes_1 = __importDefault(require("../../../services/v1/promo_codes"));
class PaymentGatewayController {
    async createOrder(req, res) {
        try {
            const { appliedPromoCodeId } = req.query || {};
            const userId = req.user?._id;
            if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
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
                if (!mongoose_1.Types.ObjectId.isValid(appliedPromoCodeId)) {
                    return res.status(400).json({
                        message: 'Invalid applied promo code ID',
                    });
                }
            }
            const userData = await auth_1.default.getUserById(userId);
            const addressId = await address_1.default.validateDefaultAddress(userId);
            const cartItems = await cart_1.default.getCart(userId, true, true);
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
            const productInventory = await product_1.default.getProductInventory(productIds);
            if (typeof productInventory !== 'object') {
                return res.status(400).json({
                    message: 'Product not found',
                });
            }
            if (!cartItems.every((item) => {
                if (!item.productData?._id)
                    return false;
                const inventory = productInventory[String(item.productData?._id)];
                return (typeof item.quantity === 'number' &&
                    item.quantity > 0 &&
                    typeof inventory === 'number' &&
                    inventory >= item.quantity);
            })) {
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
            console.log('totalAmount', totalAmount);
            let appliedCouponData = undefined;
            if (appliedPromoCodeId) {
                const promoCodeData = await promo_codes_1.default.validatePromoCodeById(appliedPromoCodeId);
                if (!promoCodeData) {
                    return res.status(400).json({
                        message: 'Invalid applied promo code',
                    });
                }
                const couponData = await coupon_1.default.validateCoupon(String(promoCodeData.couponId), userId, cartItems);
                if (!couponData) {
                    return res.status(400).json({
                        message: 'Invalid applied coupon',
                    });
                }
                const { coupon } = couponData;
                const discountedPrice = coupon_1.default.calculateDiscount({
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
            const currencySymbol = (0, currency_symbol_map_1.default)(currencyCode);
            if (!currencySymbol) {
                return res.status(400).json({
                    message: 'Invalid currency code',
                });
            }
            // Starting the process after the validation
            const order = await _razorpay_1.default.createOrder({
                amount: totalAmount * 100,
                currency: 'INR',
                notes: {
                    userId,
                },
            });
            const payment = await payment_3.default.createPayment(userId, {
                price: totalAmount,
                currencyCode,
                currencySymbol,
            }, payment_2.PAYMENT_STATUS.PENDING, String(addressId), order?.id, appliedCouponData);
            await cart_1.default.duplicateCartWithPaymentId(userId, String(payment?._id));
            const options = (0, payment_1.getRazorpayOptions)({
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
        catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Internal server error',
            });
        }
    }
}
exports.default = new PaymentGatewayController();
