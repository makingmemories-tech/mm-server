"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const cart_controller_1 = __importDefault(require("../../../api/web/v1/cart.controller"));
const auth_1 = require("../../../middlewares/auth");
const router = (0, express_1.Router)();
router.post('/cart', auth_1.validateAccessToken, cart_controller_1.default.addToCart);
router.get('/cart', auth_1.validateAccessToken, cart_controller_1.default.getCart);
router.delete('/cart/:cartItemId', auth_1.validateAccessToken, cart_controller_1.default.removeFromCart);
router.put('/cart/:cartItemId', auth_1.validateAccessToken, cart_controller_1.default.updateCartItem);
exports.default = router;
