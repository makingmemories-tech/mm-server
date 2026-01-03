"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const payment_1 = __importDefault(require("../../models/payment"));
class PaymentService {
    async createPayment(userId, amount, currency, status, addressId, razorpayOrderId) {
        return await (new payment_1.default({
            userId,
            amount,
            currency,
            status,
            addressId,
            razorpayOrderId,
        }).save());
    }
    async updatePaymentStatus(orderId, status) {
        return await payment_1.default.findOneAndUpdate({ razorpayOrderId: orderId }, {
            $set: {
                status,
            },
        }, {
            new: true,
        });
    }
}
exports.default = new PaymentService();
