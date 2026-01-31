"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const payment_1 = require("../../constants/payment");
const payment_2 = __importDefault(require("../../models/payment"));
class PaymentService {
    async createPayment(userId, priceDetails, status, addressId, razorpayOrderId, couponData) {
        return await (new payment_2.default({
            userId,
            priceDetails,
            status,
            addressId,
            razorpayOrderId,
            appliedCouponId: couponData?.appliedCouponId,
            appliedPromoCodeId: couponData?.appliedPromoCodeId,
        }).save());
    }
    async updatePaymentStatus(orderId, status) {
        return await payment_2.default.findOneAndUpdate({ razorpayOrderId: orderId }, {
            $set: {
                status,
            },
        });
    }
    async markPaymentAsPaid(orderId, razorpayPaymentId) {
        return await payment_2.default.findOneAndUpdate({ razorpayOrderId: orderId, status: payment_1.PAYMENT_STATUS.PENDING }, {
            $set: {
                status: payment_1.PAYMENT_STATUS.PAID,
                razorpayPaymentId,
            },
        }, {
            new: true,
        });
    }
    async getPaymentByRazorpayOrderId(razorpayOrderId) {
        return await payment_2.default.findOne({ razorpayOrderId });
    }
    async validateAddressIdReference(addressId) {
        return await payment_2.default.exists({ addressId });
    }
}
exports.default = new PaymentService();
