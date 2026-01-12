"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const mongoose_paginate_v2_1 = __importDefault(require("mongoose-paginate-v2"));
const models_1 = require("../constants/models");
const user_1 = require("../constants/user");
const media_1 = require("./embeddings/media");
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
const schema = new mongoose_1.default.Schema({
    providerId: {
        type: String,
        required: true,
    },
    providerType: {
        type: String,
        required: true,
        enum: Object.values(user_1.PROVIDER_TYPES),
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
            return this.providerType === user_1.PROVIDER_TYPES.EMAIL;
        },
    },
    avatarUrl: {
        type: media_1.MediaSchema,
    },
    isAdmin: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});
schema.index({ providerId: 1 }, { unique: true });
schema.plugin(mongoose_paginate_v2_1.default);
exports.default = mongoose_1.default.model(models_1.MODELS.USERS, schema);
