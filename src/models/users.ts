import mongoose, { Document } from 'mongoose';

import { MODELS } from '../constants/models';
import { PROVIDER_TYPES } from '../constants/user';
import { MediaSchema } from './embeddings/media';
import { Media } from '../@types/media';

interface IUser extends Document {
    providerId: string;
    providerType: string;
    password?: string;
    isAdmin: boolean;
    firebaseUid?: string;
    avatarUrl?: Media;
    isProviderVerified: boolean;
}

const schema = new mongoose.Schema<IUser>({
    providerId: {
        type: String,
        required: true,
    },
    providerType: {
        type: String,
        required: true,
        enum: Object.values(PROVIDER_TYPES),
    },
    isProviderVerified: {
        type: Boolean,
        default: false,
    },
    firebaseUid: {
        type: String,
    },
    password: {
        type: String,
        required: function () {
            return this.providerType === PROVIDER_TYPES.EMAIL;
        },
    },
    avatarUrl: {
        type: MediaSchema,
    },
    isAdmin: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});

schema.index({ providerId: 1 }, { unique: true });

export default mongoose.model(MODELS.USERS, schema);