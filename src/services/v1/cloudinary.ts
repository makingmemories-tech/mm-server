import Env from "../../config/env";
import cloudinary from '../../config/cloudinary';
import { CLOUDINARY_FOLDERS } from "../../constants/cloudinary";

const cloud_name = Env.CLOUDINARY_CLOUD_NAME;
const api_key = Env.CLOUDINARY_API_KEY;
const api_secret = Env.CLOUDINARY_API_SECRET || '';

class CloudinaryService {
    async generatePOSTUrl(isTemporary: boolean, folder?: string) {
        const timestamp = Math.round(new Date().getTime() / 1000);
        const folderPath = `${isTemporary ? CLOUDINARY_FOLDERS.TEMPORARY : CLOUDINARY_FOLDERS.PERMANENT}${folder ? `/${folder}` : ''}`;
        const signature = cloudinary.utils.api_sign_request({
            timestamp,
            folder: folderPath,
        }, api_secret);

        return {
            signature: signature,
            apiKey: api_key,
            cloudName: cloud_name,
            timestamp: timestamp,
            folder: folderPath,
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