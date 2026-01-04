"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = __importDefault(require("./auth"));
const user_1 = __importDefault(require("./user"));
const config_1 = __importDefault(require("./config"));
const product_1 = __importDefault(require("./product"));
const category_1 = __importDefault(require("./category"));
const cart_1 = __importDefault(require("./cart"));
const address_1 = __importDefault(require("./address"));
const payment_1 = __importDefault(require("./payment"));
const order_1 = __importDefault(require("./order"));
const coupon_1 = __importDefault(require("./coupon"));
const router = (0, express_1.Router)();
router.use('/api/v1/web', auth_1.default, user_1.default, config_1.default, product_1.default, category_1.default, cart_1.default, address_1.default, payment_1.default, order_1.default, coupon_1.default);
exports.default = router;
