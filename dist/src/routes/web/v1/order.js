"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const order_controller_1 = __importDefault(require("../../../api/web/v1/order.controller"));
const auth_1 = require("../../../middlewares/auth");
const router = (0, express_1.Router)();
router.get('/orders', auth_1.validateAccessToken, order_controller_1.default.getOrders);
router.get('/orders/:orderId/products', auth_1.validateAccessToken, order_controller_1.default.getAssociatedProducts);
exports.default = router;
