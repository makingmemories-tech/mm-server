"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const attribute_controller_1 = __importDefault(require("../../../api/admin/v1/attribute.controller"));
const router = (0, express_1.Router)();
router.post('/attribute', attribute_controller_1.default.createAttribute);
router.put('/attribute/:attributeId', attribute_controller_1.default.updateAttribute);
exports.default = router;
