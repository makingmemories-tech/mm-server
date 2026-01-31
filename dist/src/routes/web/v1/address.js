"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const address_controller_1 = __importDefault(require("../../../api/web/v1/address.controller"));
const auth_1 = require("../../../middlewares/auth");
const router = (0, express_1.Router)();
router.post('/address', auth_1.validateAccessToken, address_controller_1.default.addAddress);
router.put('/address/:addressId', auth_1.validateAccessToken, address_controller_1.default.updateAddress);
router.patch('/address/:addressId/default', auth_1.validateAccessToken, address_controller_1.default.setDefaultAddress);
router.get('/addresses', auth_1.validateAccessToken, address_controller_1.default.getAddresses);
router.delete('/address/:addressId', auth_1.validateAccessToken, address_controller_1.default.deleteAddress);
exports.default = router;
