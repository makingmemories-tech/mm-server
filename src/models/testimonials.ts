import { Schema, model } from 'mongoose';
import { PaginateModel } from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';
import { MODELS } from '../constants/models';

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

interface ITestimonial {
    name: string;
    text: string;
    rating?: number;
}

const schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    text: {
        type: String,
        required: true,
    },
    rating: {
        type: Number,
    },
});

schema.plugin(mongoosePaginate);

export default model<ITestimonial, PaginateModel<ITestimonial>>(MODELS.TESTIMONIALS, schema);