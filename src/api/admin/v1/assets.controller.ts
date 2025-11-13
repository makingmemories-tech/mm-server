import { Request, Response } from "express";

import CloudinaryService from '../../../services/v1/cloudinary';

class AssetsController {
    async generateSignedUrl(req: Request, res: Response) {
        const response = await CloudinaryService.generatePOSTUrl();
        res.status(200).json({
            data: response,
        });
    }
}

export default new AssetsController();