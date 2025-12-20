"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const models_1 = require("../constants/models");
const user_1 = require("../constants/user");
const media_1 = require("./embeddings/media");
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
exports.default = mongoose_1.default.model(models_1.MODELS.USERS, schema);
