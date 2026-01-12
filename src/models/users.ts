import mongoose, { Document, PaginateModel } from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

import { MODELS } from '../constants/models';
import { PROVIDER_TYPES } from '../constants/user';
import { MediaSchema } from './embeddings/media';
import { Media } from '../@types/media';

const myCustomLabels = {
    totalDocs: 'itemCount',
    docs: 'data',
    limit: 'perPage',
    page: 'currentPage',
    nextPage: 'next',
    prevPage: 'prev',
    totalPages: 'pageCount',
    pagingCounter: 'slNo',
    meta: 'paginator',
};
mongoosePaginate.paginate.options = { customLabels: myCustomLabels };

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
schema.plugin(mongoosePaginate);

export default mongoose.model<IUser, PaginateModel<IUser>>(MODELS.USERS, schema);