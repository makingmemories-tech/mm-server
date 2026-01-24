import { Request, Response } from "express";

import CloudinaryService from '../../../services/v1/cloudinary';

class AssetsController {
    async generateSignedUrl(req: Request, res: Response) {
        const { folder, isTemporary = true } = req.body;
        if (!folder || typeof folder !== 'string') {
            return res.status(400).json({
                message: 'Folder is required and must be a string',
            });
        }
        if (isTemporary === undefined || typeof isTemporary !== 'boolean') {
            return res.status(400).json({
                message: 'Is temporary is required and must be a boolean',
            });
        }
        const response = await CloudinaryService.generatePOSTUrl(isTemporary, folder);
        res.status(200).json({
            data: response,
        });
    }
}

export default new AssetsController();