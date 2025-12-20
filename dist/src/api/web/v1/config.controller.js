"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = __importDefault(require("../../../services/v1/config"));
class ConfigController {
    getProductListingConfig(req, res) {
        const configData = config_1.default.getProductListingConfig();
        res.status(200).json({
            data: configData,
        });
    }
}
exports.default = new ConfigController();
