"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const assets_controller_1 = __importDefault(require("../../../api/admin/v1/assets.controller"));
const router = (0, express_1.Router)();
router.post('/assets/signed-url', assets_controller_1.default.generateSignedUrl);
exports.default = router;
