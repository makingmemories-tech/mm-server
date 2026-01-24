import { model, PaginateModel, Schema } from "mongoose";
import { MODELS } from "../constants/models";
import mongoosePaginate from 'mongoose-paginate-v2';

interface IFontVariant {
    weight: string;
    style: string;
    url: string;
    fullName: string;
}

interface IFont {
    family: string;
    variants: IFontVariant[];
}

const FontVariantSchema = new Schema<IFontVariant>({
    weight: {
        type: String,
    },
    style: {
        type: String,
    },
    url: {
        type: String,
    },
    fullName: {
        type: String,
    },
});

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

const schema = new Schema<IFont>({
    family: {
        type: String,
    },
    variants: {
        type: [FontVariantSchema],
        default: undefined,
    }
}, {
    timestamps: true,
});

schema.plugin(mongoosePaginate);

export default model<IFont, PaginateModel<IFont>>(MODELS.FONTS, schema);