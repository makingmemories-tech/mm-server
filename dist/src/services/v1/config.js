"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const configs_1 = require("../../constants/configs");
const configs_2 = __importDefault(require("../../models/configs"));
class ConfigService {
    async getProductListingConfig() {
        const config = configs_1.CONFIG_IDENTIFIERS.PRODUCT_LISTING;
        const configData = await configs_2.default.findOne({
            identifier: config.identifier,
            version: config.version,
        }).lean();
        return configData?.config;
    }
}
exports.default = new ConfigService();
