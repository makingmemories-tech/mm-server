"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const mongoose_paginate_v2_1 = __importDefault(require("mongoose-paginate-v2"));
const FontVariantSchema = new mongoose_1.Schema({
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
mongoose_paginate_v2_1.default.paginate.options = { customLabels: myCustomLabels };
const schema = new mongoose_1.Schema({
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
schema.plugin(mongoose_paginate_v2_1.default);
exports.default = (0, mongoose_1.model)(models_1.MODELS.FONTS, schema);
