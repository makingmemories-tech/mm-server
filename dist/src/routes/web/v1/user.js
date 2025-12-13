"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = __importDefault(require("../../../api/web/v1/user.controller"));
const auth_1 = require("../../../middlewares/auth");
const router = (0, express_1.Router)();
router.get('/user', auth_1.validateAccessToken, user_controller_1.default.getUser);
exports.default = router;
