"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = __importDefault(require("../../../api/web/v1/auth.controller"));
const router = (0, express_1.Router)();
router.post('/auth/signup', auth_controller_1.default.signupWithEmail);
router.post('/auth/login', auth_controller_1.default.loginWithEmail);
router.post('/auth/social-login', auth_controller_1.default.socialLogin);
router.get('/auth/refresh-access-token', auth_controller_1.default.refreshAccessToken);
router.post('/auth/logout', auth_controller_1.default.logout);
exports.default = router;
