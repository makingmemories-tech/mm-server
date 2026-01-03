"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const payment_gateway_controller_1 = __importDefault(require("../../../api/web/v1/payment_gateway.controller"));
const auth_1 = require("../../../middlewares/auth");
const router = (0, express_1.Router)();
router.get('/payment/order', auth_1.validateAccessToken, payment_gateway_controller_1.default.createOrder);
exports.default = router;
