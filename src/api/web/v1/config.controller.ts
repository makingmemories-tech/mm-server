import { Request, Response } from "express";
import ConfigService from "../../../services/v1/config";

class ConfigController {
    async getProductListingConfig(req: Request, res: Response) {
        const configData = await ConfigService.getProductListingConfigForClient();

        if (!configData) {
            return res.status(404).json({
                message: 'Config not found',
            });
        }

        res.status(200).json({
            data: configData,
        });
    }
}

export default new ConfigController();