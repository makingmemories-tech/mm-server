import { v2 as cloudinary } from 'cloudinary';
import Env from "./env";

const cloud_name = Env.CLOUDINARY_CLOUD_NAME;
const api_key = Env.CLOUDINARY_API_KEY;
const api_secret = Env.CLOUDINARY_API_SECRET;

cloudinary.config({ 
    cloud_name, 
    api_key,
    api_secret
});

export default cloudinary;