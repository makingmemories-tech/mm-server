import UserMedia from "../../models/user_media";

interface CreateMediaPayload {
    url: string;
    key: string;
    name: string;
    dimensions?: {
        width?: number;
        height?: number;
    };
}

interface PaginationOptions {
    page: number;
    limit: number;
}

class UserMediaService {
    async createMedia(userId: string, payload: CreateMediaPayload) {
        const media = new UserMedia({
            userId,
            url: payload.url,
            key: payload.key,
            name: payload.name,
            dimensions: payload.dimensions,
        });
        return await media.save();
    }

    async getMediasByUserId(userId: string, options: PaginationOptions) {
        const { page = 1, limit = 20 } = options;

        return await UserMedia.paginate({
            userId,
        }, {
            page,
            limit,
        });
    }

    async deleteMedia(userId: string, mediaId: string) {
        return await UserMedia.deleteOne({
            _id: mediaId,
            userId,
        });
    }

    async getMediaById(userId: string, mediaId: string) {
        return await UserMedia.findOne({
            _id: mediaId,
            userId,
        }).lean();
    }
}

export default new UserMediaService();

