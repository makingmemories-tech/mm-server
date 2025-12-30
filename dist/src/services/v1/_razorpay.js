"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const razorpay_1 = __importDefault(require("../../config/razorpay"));
class RazorpayService {
    async createOrder({ amount, currency, notes, }) {
        return await razorpay_1.default.orders.create({
            amount,
            currency,
            notes,
        });
    }
}
exports.default = new RazorpayService();
