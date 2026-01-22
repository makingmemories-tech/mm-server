"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_media_controller_1 = __importDefault(require("../../../api/web/v1/user_media.controller"));
const auth_1 = require("../../../middlewares/auth");
const router = (0, express_1.Router)();
router.post('/user-media', auth_1.validateAccessToken, user_media_controller_1.default.createMedia);
router.get('/user-media', auth_1.validateAccessToken, user_media_controller_1.default.getMedia);
router.delete('/user-media/:id', auth_1.validateAccessToken, user_media_controller_1.default.deleteMedia);
exports.default = router;
