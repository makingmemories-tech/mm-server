"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const config_controller_1 = __importDefault(require("../../../api/web/v1/config.controller"));
const router = (0, express_1.Router)();
router.get('/config/product-listing', config_controller_1.default.getProductListingConfig);
exports.default = router;
