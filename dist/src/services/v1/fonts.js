"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fonts_1 = __importDefault(require("../../models/fonts"));
class FontsService {
    async getPaginatedFonts(page, limit, filterQuery = {}) {
        const fonts = await fonts_1.default.paginate(filterQuery, {
            page,
            limit,
            lean: true,
            sort: {
                createdAt: -1,
            },
            projection: {
                family: 1,
                variants: 1,
                createdAt: 1,
                updatedAt: 1,
            },
        });
        return fonts;
    }
}
exports.default = new FontsService();
