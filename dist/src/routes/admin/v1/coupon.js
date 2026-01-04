"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const coupon_controller_1 = __importDefault(require("../../../api/admin/v1/coupon.controller"));
const router = (0, express_1.Router)();
router.post('/coupon', coupon_controller_1.default.createCoupon);
router.post('/promo-code', coupon_controller_1.default.createPromoCode);
exports.default = router;
