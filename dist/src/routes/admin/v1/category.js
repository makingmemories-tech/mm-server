"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const category_controller_1 = __importDefault(require("../../../api/admin/v1/category.controller"));
const router = (0, express_1.Router)();
router.put('/category/:categoryId', category_controller_1.default.updateCategory);
router.post('/category', category_controller_1.default.createCategory);
router.get('/categories', category_controller_1.default.getCategories);
exports.default = router;
