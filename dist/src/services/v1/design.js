"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const designs_1 = __importDefault(require("../../models/designs"));
class DesignService {
    async lockDesign(designId) {
        return await designs_1.default.updateOne({
            _id: designId,
            isLocked: false,
        }, {
            $set: {
                isLocked: true,
            },
        });
    }
    async deleteDesign(designId) {
        return await designs_1.default.updateOne({
            _id: designId,
        }, {
            $set: {
                isDeleted: true,
            },
        });
    }
}
exports.default = new DesignService();
