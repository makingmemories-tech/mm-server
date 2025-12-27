import { CONFIG_IDENTIFIERS } from "../../constants/configs";
import Configs from "../../models/configs";

class ConfigService {
    async getProductListingConfigForClient() {
        const config = CONFIG_IDENTIFIERS.PRODUCT_LISTING;
        const configData = await Configs.findOne({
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
        const config = CONFIG_IDENTIFIERS.PRODUCT_LISTING;
        const configData = await Configs.findOne({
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

export default new ConfigService();