"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRazorpayWebhook = void 0;
const crypto_1 = __importDefault(require("crypto"));
const env_1 = __importDefault(require("../config/env"));
const validateRazorpayWebhook = (req, res, next) => {
    const signature = req.headers['x-razorpay-signature'];
    if (!signature) {
        return res.status(400).json({
            message: 'Signature is required',
        });
    }
    const hmac = crypto_1.default.createHmac('sha256', env_1.default.RAZORPAY_WEBHOOK_SECRET || '');
    hmac.update(JSON.stringify(req.body));
    const calculatedSignature = hmac.digest('hex');
    if (calculatedSignature !== signature) {
        return res.status(400).json({
            message: 'Invalid signature',
        });
    }
    next();
};
exports.validateRazorpayWebhook = validateRazorpayWebhook;
