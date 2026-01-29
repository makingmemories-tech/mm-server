import { Design } from "../../@types/design";
import Designs from "../../models/designs";

class DesignService {
    async lockDesign(designId: string) {
        return await Designs.updateOne({
            _id: designId,
            isLocked: false,
        }, {
            $set: {
                isLocked: true,
            },
        });
    }

    async deleteDesign(designId: string) {
        return await Designs.updateOne({
            _id: designId,
        }, {
            $set: {
                isDeleted: true,
            },
        });
    }

    async createOrUpdateDesignByProductIdAndUserId(productId: string, userId: string, design: Partial<Design>) {
        return await Designs.updateOne({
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

    async getDesignByProductIdAndUserId(productId: string, userId: string, designId?: string, isAdmin = false) {
        return await Designs.findOne({
            ...(designId ? { _id: designId } : {}),
            productId,
            ...((isAdmin && designId) ? ({}) : {
                userId,
            }),
            ...((isAdmin || designId) ? ({}) : {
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

export default new DesignService();