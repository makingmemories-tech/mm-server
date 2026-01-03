"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const payment_gateway_1 = __importDefault(require("../../../api/webhooks/v1/payment_gateway"));
const _razorpay_1 = require("../../../middlewares/_razorpay");
const router = (0, express_1.Router)();
router.post('/razorpay', _razorpay_1.validateRazorpayWebhook, payment_gateway_1.default.handleWebhook);
exports.default = router;
