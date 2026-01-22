import { model, PaginateModel, Schema, Types } from "mongoose";
import { MODELS } from "../constants/models";
import mongoosePaginate from 'mongoose-paginate-v2';

export interface IUserMedia {
    userId: Types.ObjectId;
    url: string;
    key: string;
    name: string;
    dimensions?: {
        width?: number;
        height?: number;
    };
    isDeleted: boolean;
}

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

const schema = new Schema<IUserMedia>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.USERS,
        required: true,
        index: true,
    },
    url: {
        type: String,
        required: true,
    },
    key: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        default: `Untitled-${new Date().toISOString()}`,
    },
    dimensions: {
        width: Number,
        height: Number,
    },
}, {
    timestamps: true,
});

schema.plugin(mongoosePaginate);

export default model<IUserMedia, PaginateModel<IUserMedia>>(MODELS.USER_MEDIA, schema);

