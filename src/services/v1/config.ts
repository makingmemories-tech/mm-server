import { CONFIG_IDENTIFIERS } from "../../constants/configs";
import Configs from "../../models/configs";

class ConfigService {
    async getProductListingConfig() {
        const config = CONFIG_IDENTIFIERS.PRODUCT_LISTING;
        const configData = await Configs.findOne({
            identifier: config.identifier,
            version: config.version,
        }).lean();
        return configData?.config;
    }
}

export default new ConfigService();