"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const index_1 = __importDefault(require("./admin/v1/index"));
const index_2 = __importDefault(require("./web/v1/index"));
const index_3 = __importDefault(require("./webhook/v1/index"));
const router = (0, express_1.Router)();
router.use(index_1.default, index_2.default, index_3.default);
exports.default = router;
