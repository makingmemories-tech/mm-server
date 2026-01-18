"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const attributes_1 = __importDefault(require("../../models/attributes"));
class AttributeService {
    async createAttribute(name, productId, options, priority, description) {
        return await (new attributes_1.default({
            name,
            description,
            productId,
            options,
            priority,
        }).save());
    }
    async updateAttribute(attributeId, options) {
        const updatedItems = {};
        if (options.name)
            updatedItems.name = options.name;
        if (options.description)
            updatedItems.description = options.description;
        if (options.priority)
            updatedItems.priority = options.priority;
        const updatedAddOptions = options.addOptions?.map((value) => ({
            ...value,
            _id: new mongoose_1.Types.ObjectId(),
        }));
        const updatedRemoveOptions = options.removeOptions?.map((value) => new mongoose_1.Types.ObjectId(value));
        return await attributes_1.default.updateOne({ _id: attributeId }, [
            {
                $set: {
                    ...updatedItems,
                    options: {
                        $concatArrays: [
                            { $filter: { input: "$options", as: "o", cond: { $not: { $in: ["$$o._id", updatedRemoveOptions] } } } },
                            updatedAddOptions,
                        ]
                    }
                }
            },
        ]);
    }
    async getAttributesByProductId(productId) {
        return await attributes_1.default.find({
            productId,
        }, {
            _id: 1,
            name: 1,
            description: 1,
            options: 1,
            priority: 1,
            productId: 1,
            createdAt: 1,
            updatedAt: 1,
        }).sort({ priority: 1 }).lean();
    }
}
exports.default = new AttributeService();
