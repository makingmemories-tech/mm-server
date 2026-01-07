"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const category_1 = __importDefault(require("./category"));
const assets_1 = __importDefault(require("./assets"));
const product_1 = __importDefault(require("./product"));
const auth_1 = __importDefault(require("./auth"));
const attribute_1 = __importDefault(require("./attribute"));
const coupon_1 = __importDefault(require("./coupon"));
const order_1 = __importDefault(require("./order"));
const router = (0, express_1.Router)();
router.use('/api/v1/admin', category_1.default, assets_1.default, product_1.default, auth_1.default, attribute_1.default, coupon_1.default, order_1.default);
exports.default = router;
