"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_controller_1 = __importDefault(require("../../../api/admin/v1/product.controller"));
const router = (0, express_1.Router)();
router.put('/product/:productId', product_controller_1.default.updateProduct);
router.get('/product/:productId', product_controller_1.default.getProductDetails);
router.post('/product/:productId/variant', product_controller_1.default.createVariantProduct);
router.post('/product', product_controller_1.default.createProduct);
router.get('/products', product_controller_1.default.getProducts);
exports.default = router;
