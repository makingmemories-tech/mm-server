import { Request, Response } from "express";
import ConfigService from "../../../services/v1/config";

class ConfigController {
    getProductListingConfig(req: Request, res: Response) {
        const configData = ConfigService.getProductListingConfig();
        res.status(200).json({
            data: configData,
        });
    }
}

export default new ConfigController();