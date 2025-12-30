"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const razorpay_1 = __importDefault(require("razorpay"));
const env_1 = __importDefault(require("./env"));
const RazorpayInstance = new razorpay_1.default({
    key_id: env_1.default.RAZORPAY_KEY,
    key_secret: env_1.default.RAZORPAY_SECRET,
});
exports.default = RazorpayInstance;
