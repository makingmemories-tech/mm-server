import { Types } from "mongoose";

export interface Media {
    _id?: string | Types.ObjectId;
    url?: string | null;
    key?: string | null;
    dimensions?: {
        width?: number | null;
        height?: number | null;
    } | null;
    isThumbnail?: boolean | null;
    isDeleted?: boolean | null;
}