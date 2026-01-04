"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const coupon_controller_1 = __importDefault(require("../../../api/web/v1/coupon.controller"));
const auth_1 = require("../../../middlewares/auth");
const router = (0, express_1.Router)();
router.get('/coupon/validate', auth_1.validateAccessToken, coupon_controller_1.default.validatePromoCode);
exports.default = router;
