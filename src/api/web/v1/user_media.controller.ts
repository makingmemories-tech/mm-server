import { Request, Response } from "express";
import { Types } from "mongoose";
import { CreateUserMediaValidation, GetUserMediaQueryValidation } from "./validations/user_media";
import UserMediaService from "../../../services/v1/user_media";
import AssetsUtils from "../../../utils/assets";
import CloudinaryService from "../../../services/v1/cloudinary";

class UserMediaController {
    async createMedia(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        const validate = CreateUserMediaValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: "Invalid request body",
                errors: validate.error.issues,
            });
        }

        const {
            url,
            name,
            dimensions,
        } = validate.data;

        const asset = await AssetsUtils.moveAssetToPermanent({
            url,
        });

        const media = await UserMediaService.createMedia(userId, {
            url: asset.url,
            key: asset.key,
            name,
            dimensions,
        });

        res.status(201).json({
            message: "Media saved successfully",
            data: media,
        });
    }

    async getMedia(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        const validate = GetUserMediaQueryValidation.safeParse(req.query);
        if (!validate.success) {
            return res.status(400).json({
                message: "Invalid query parameters",
                errors: validate.error.issues,
            });
        }

        const result = await UserMediaService.getMediasByUserId(userId, validate.data);

        res.status(200).json({
            message: "Medias retrieved successfully",
            data: result?.data,
            pagination: result?.paginator,
        });
    }

    async deleteMedia(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        const { id } = req.params || {};
        if (!id || !Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid media ID",
            });
        }

        const mediaDoc = await UserMediaService.getMediaById(userId, id);
        if (!mediaDoc) {
            return res.status(404).json({
                message: "Media not found",
            });
        }

        if (mediaDoc.key) await CloudinaryService.deleteImage(mediaDoc.key);
        await UserMediaService.deleteMedia(userId, id);

        res.status(200).json({
            message: "Media deleted successfully",
        });
    }
}

export default new UserMediaController();

