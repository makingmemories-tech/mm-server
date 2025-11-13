import Env from "../../config/env";
import cloudinary from '../../config/cloudinary';
import { CLOUDINARY_FOLDERS } from "../../constants/cloudinary";

const cloud_name = Env.CLOUDINARY_CLOUD_NAME;
const api_key = Env.CLOUDINARY_API_KEY;
const api_secret = Env.CLOUDINARY_API_SECRET || '';

class CloudinaryService {
    async generatePOSTUrl() {
        const timestamp = Math.round(new Date().getTime() / 1000);
        const signature = cloudinary.utils.api_sign_request({
            timestamp,
            folder: CLOUDINARY_FOLDERS.CATEGORIES,
        }, api_secret);

        return {
            signature: signature,
            apiKey: api_key,
            cloudName: cloud_name,
            timestamp: timestamp,
            folder: CLOUDINARY_FOLDERS.CATEGORIES,
        }
    }

    async deleteImage(mediaId: string) {
        return cloudinary.uploader.destroy(mediaId);
    }

    async deleteImages(mediaIds: string[]) {
        return cloudinary.api.delete_all_resources({
            public_ids: mediaIds
        });
    }
}

export default new CloudinaryService();