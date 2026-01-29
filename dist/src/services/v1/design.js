"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const designs_1 = __importDefault(require("../../models/designs"));
class DesignService {
    async lockDesign(designId) {
        return await designs_1.default.updateOne({
            _id: designId,
            isLocked: false,
        }, {
            $set: {
                isLocked: true,
            },
        });
    }
    async deleteDesign(designId) {
        return await designs_1.default.updateOne({
            _id: designId,
        }, {
            $set: {
                isDeleted: true,
            },
        });
    }
    async createOrUpdateDesignByProductIdAndUserId(productId, userId, design) {
        return await designs_1.default.updateOne({
            productId,
            userId,
            isLocked: false,
            isDeleted: false,
        }, {
            $set: {
                ...design,
            },
        }, {
            upsert: true,
        });
    }
    async getDesignByProductIdAndUserId(productId, userId, designId, isAdmin = false) {
        return await designs_1.default.findOne({
            ...(designId ? { _id: designId } : {}),
            productId,
            ...((isAdmin && designId) ? ({}) : {
                userId,
            }),
            ...((isAdmin && designId) ? ({}) : {
                isLocked: false,
                isDeleted: false,
            }),
        }, {
            productId: 1,
            layers: 1,
            thumbnails: 1,
            createdAt: 1,
            updatedAt: 1,
        }).lean();
    }
}
exports.default = new DesignService();
