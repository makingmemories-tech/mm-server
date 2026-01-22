import { Media } from "../@types/media";
import cloudinary from '../config/cloudinary';
import { CLOUDINARY_FOLDERS } from "../constants/cloudinary";

class AssetsUtils {
    async moveAssetToPermanent(media: Media) {
        const { url: temporaryUrl } = media;
        if (!temporaryUrl) {
            throw new Error("Invalid media");
        }

        const result = await cloudinary.uploader.upload(temporaryUrl, {
            folder: CLOUDINARY_FOLDERS.PERMANENT,
        });

        return {
            url: result.secure_url,
            key: result.public_id,
        };
    }
}

export default new AssetsUtils();