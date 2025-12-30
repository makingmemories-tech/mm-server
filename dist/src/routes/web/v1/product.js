"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_controller_1 = __importDefault(require("../../../api/web/v1/product.controller"));
const router = (0, express_1.Router)();
router.post('/products/search', product_controller_1.default.getProducts);
router.get('/products/featured', product_controller_1.default.getFeaturedProducts);
router.get('/product/:productId', product_controller_1.default.getProductDetails);
exports.default = router;
