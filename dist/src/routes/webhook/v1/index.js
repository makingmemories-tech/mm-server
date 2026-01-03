"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const _razorpay_1 = __importDefault(require("./_razorpay"));
const router = (0, express_1.Router)();
router.use('/api/v1/webhook', _razorpay_1.default);
exports.default = router;
