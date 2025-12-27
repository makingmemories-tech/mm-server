"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const configs_1 = require("../../constants/configs");
const configs_2 = __importDefault(require("../../models/configs"));
class ConfigService {
    async getProductListingConfigForClient() {
        const config = configs_1.CONFIG_IDENTIFIERS.PRODUCT_LISTING;
        const configData = await configs_2.default.findOne({
            identifier: config.identifier,
            isActive: true,
        }, {
            _id: 0,
            "config.filters.id": 1,
            "config.filters.heading": 1,
            "config.filters.type": 1,
            "config.filters.options.label": 1,
            "config.filters.options.value": 1,
            "config.filters.validations.min": 1,
            "config.filters.validations.max": 1,
            "config.filters.validations.step": 1,
            "config.sorting.options.label": 1,
            "config.sorting.options.value": 1,
            "config.filters.options.min": 1,
            "config.filters.options.max": 1,
        }).lean();
        return configData;
    }
    async getProductListingConfigForProcessing() {
        const config = configs_1.CONFIG_IDENTIFIERS.PRODUCT_LISTING;
        const configData = await configs_2.default.findOne({
            identifier: config.identifier,
            isActive: true,
        }, {
            _id: 0,
            "config.filters": 1,
            "config.sorting": 1,
        }).lean();
        return configData;
    }
}
exports.default = new ConfigService();
