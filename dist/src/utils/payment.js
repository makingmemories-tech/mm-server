"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRazorpayOptions = void 0;
const env_1 = __importDefault(require("../config/env"));
const getRazorpayOptions = ({ amount, currency, orderId, userDetails, notes, }) => {
    const { name, email, phone } = userDetails || {};
    return {
        key: env_1.default.RAZORPAY_KEY,
        amount,
        currency,
        name: env_1.default.RAZORPAY_BUSINESS_NAME,
        order_id: orderId,
        prefill: {
            name: name || '',
            email: email || '',
            contact: phone || '',
        },
        notes,
        theme: {
            color: '#360031',
        },
    };
};
exports.getRazorpayOptions = getRazorpayOptions;
