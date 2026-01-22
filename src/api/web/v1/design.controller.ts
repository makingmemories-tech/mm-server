import { Request, Response } from "express";
import { Types } from "mongoose";
import { CreateOrUpdateDesignValidation } from "./validations/design";
import DesignService from "../../../services/v1/design";

class DesignController {
    async createOrUpdateDesign(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        const { productId } = req.params || {};
        if (!productId || !Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: 'Invalid product ID',
            });
        }

        const validate = CreateOrUpdateDesignValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { layers, thumbnails } = validate.data;
        const layersArray = layers ? JSON.parse(layers) : [];

        await DesignService.createOrUpdateDesignByProductIdAndUserId(productId, userId, {
            layers: layersArray,
            ...((thumbnails && Array.isArray(thumbnails) && thumbnails.length > 0) ? { thumbnails } : {}),
        });

        res.status(200).json({
            message: 'Design created or updated successfully',
        });
    }

    async getDesign(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        const { productId } = req.params || {};
        if (!productId || !Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: 'Invalid product ID',
            });
        }

        const design = await DesignService.getDesignByProductIdAndUserId(productId, userId);
        res.status(200).json({
            data: design || {},
        });
    }
}

export default new DesignController();