import { Request, Response } from "express";

import CloudinaryService from '../../../services/v1/cloudinary';
import { Types } from "mongoose";

class AssetsController {
    async generateTemporaryUploadUrl(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Invalid user',
            });
        }
        const response = await CloudinaryService.generatePOSTUrl(true, String(userId));
        res.status(200).json({
            data: response,
        });
    }
}

export default new AssetsController();