import { model, Schema, Types } from "mongoose";
import { MODELS } from "../constants/models";
import { MediaSchema } from "./embeddings/media";
import { Media } from "../@types/media";

export interface IDesign {
    userId: Types.ObjectId;
    productId: Types.ObjectId;
    layers?: any[];
    thumbnails?: Media[];
    isLocked: boolean;
    isDeleted: boolean;
}

const schema = new Schema<IDesign>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.USERS,
        required: true,
    },
    productId: {
        type: Schema.Types.ObjectId,
        ref: MODELS.PRODUCTS,
        required: true,
    },
    layers: {
        type: [Schema.Types.Mixed],
        default: undefined,
    },
    thumbnails: {
        type: [MediaSchema],
        default: undefined,
    },
    isLocked: {
        type: Boolean,
        default: false,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});

schema.index({
    userId: 1,
    productId: 1,
}, {
    unique: true,
    partialFilterExpression: {
        isLocked: false,
        isDeleted: false,
    },
});

export default model(MODELS.DESIGNS, schema);