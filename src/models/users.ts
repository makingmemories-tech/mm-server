import mongoose, { Document } from 'mongoose';

import { MODELS } from '../constants/models';
import { PROVIDER_TYPES } from '../constants/user';

interface IUser extends Document {
    providerId: string;
    providerType: string;
    password?: string;
    isAdmin: boolean;
    firebaseUid?: string;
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
    isAdmin: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});

schema.index({ providerId: 1 }, { unique: true });

export default mongoose.model(MODELS.USERS, schema);