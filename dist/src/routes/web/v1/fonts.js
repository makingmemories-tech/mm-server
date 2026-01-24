"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const fonts_controller_1 = __importDefault(require("../../../api/web/v1/fonts.controller"));
const router = (0, express_1.Router)();
router.get('/fonts', fonts_controller_1.default.getPaginatedFonts);
exports.default = router;
