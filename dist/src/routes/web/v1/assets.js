"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const asset_controller_1 = __importDefault(require("../../../api/web/v1/asset.controller"));
const auth_1 = require("../../../middlewares/auth");
const router = (0, express_1.Router)();
router.post('/asset/temporary-upload-url', auth_1.validateAccessToken, asset_controller_1.default.generateTemporaryUploadUrl);
exports.default = router;
