"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const mongoose_paginate_v2_1 = __importDefault(require("mongoose-paginate-v2"));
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
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.USERS,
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
schema.plugin(mongoose_paginate_v2_1.default);
exports.default = (0, mongoose_1.model)(models_1.MODELS.USER_MEDIA, schema);
