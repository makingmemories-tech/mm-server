"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const order_controller_1 = __importDefault(require("../../../api/admin/v1/order.controller"));
const router = (0, express_1.Router)();
router.post('/orders', order_controller_1.default.getOrders);
router.get('/order/:orderId/details', order_controller_1.default.getOrderDetails);
router.put('/order/:orderId/shipping-link', order_controller_1.default.updateShippingLink);
exports.default = router;
