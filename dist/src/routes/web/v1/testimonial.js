"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const testimonials_controller_1 = __importDefault(require("../../../api/web/v1/testimonials.controller"));
const router = (0, express_1.Router)();
router.get('/testimonials', testimonials_controller_1.default.getTestimonials);
exports.default = router;
