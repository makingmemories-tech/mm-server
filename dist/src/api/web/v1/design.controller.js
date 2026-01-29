"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const design_1 = require("./validations/design");
const design_2 = __importDefault(require("../../../services/v1/design"));
const assets_1 = __importDefault(require("../../../utils/assets"));
const cloudinary_1 = __importDefault(require("../../../services/v1/cloudinary"));
class DesignController {
    async createOrUpdateDesign(req, res) {
        const userId = req.user?._id;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        const { productId } = req.params || {};
        if (!productId || !mongoose_1.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: 'Invalid product ID',
            });
        }
        const validate = design_1.CreateOrUpdateDesignValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { layers, thumbnails } = validate.data;
        const layersArray = layers ? JSON.parse(layers) : [];
        const design = (await design_2.default.getDesignByProductIdAndUserId(productId, userId))?.layers || [];
        const newImageLayers = layersArray.filter((layer) => !design.some(d => d.id === layer.id) && layer.type === 'image');
        const removedImageLayers = design.filter((layer) => !layersArray.some((d) => d.id === layer.id) && layer.type === 'image');
        const newImagesPromises = [];
        newImageLayers.forEach((layer) => {
            newImagesPromises.push((async () => {
                const asset = await assets_1.default.moveAssetToPermanent({
                    url: layer.src,
                });
                const imageLayer = layersArray.find((l) => l.id === layer.id);
                if (imageLayer) {
                    imageLayer.src = asset.url;
                    imageLayer.key = asset.key;
                }
            })());
        });
        const removedImagesPromises = [];
        removedImageLayers.forEach((layer) => {
            if (layer.key) {
                removedImagesPromises.push((async () => {
                    await cloudinary_1.default.deleteImage(layer.key);
                })());
            }
        });
        layersArray.forEach((layer) => {
            const designLayer = design.find((d) => d.id === layer.id);
            if (designLayer) {
                layer.key = designLayer.key;
            }
        });
        await Promise.all(newImagesPromises.concat(removedImagesPromises));
        await design_2.default.createOrUpdateDesignByProductIdAndUserId(productId, userId, {
            layers: layersArray,
            ...((thumbnails && Array.isArray(thumbnails) && thumbnails.length > 0) ? { thumbnails } : {}),
        });
        res.status(200).json({
            message: 'Design created or updated successfully',
        });
    }
    async getDesign(req, res) {
        const userId = req.user?._id;
        const isAdmin = req.user?.isAdmin;
        if (!userId || !mongoose_1.Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }
        const { productId } = req.params || {};
        const { designId } = req.query || {};
        if (!productId || !mongoose_1.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: 'Invalid product ID',
            });
        }
        if (designId && (typeof designId !== 'string' || !mongoose_1.Types.ObjectId.isValid(designId))) {
            return res.status(400).json({
                message: 'Invalid design ID',
            });
        }
        const design = await design_2.default.getDesignByProductIdAndUserId(productId, userId, designId, isAdmin);
        res.status(200).json({
            data: design || {},
        });
    }
}
exports.default = new DesignController();
