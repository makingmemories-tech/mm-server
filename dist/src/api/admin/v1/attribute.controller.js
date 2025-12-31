"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const attribute_1 = __importDefault(require("../../../services/v1/attribute"));
const attribute_2 = require("./validations/attribute");
const mongoose_1 = require("mongoose");
class AttributeController {
    async createAttribute(req, res) {
        const validate = attribute_2.CreateAttributeValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { productId, name, description, options, priority, } = validate.data;
        const attribute = await attribute_1.default.createAttribute(name, productId, options, priority, description);
        res.status(200).json({
            message: 'Attribute created successfully',
            data: attribute,
        });
    }
    async updateAttribute(req, res) {
        const attributeId = req.params?.attributeId;
        if (!attributeId || !mongoose_1.Types.ObjectId.isValid(attributeId)) {
            return res.status(400).json({
                message: 'Invalid attribute ID',
            });
        }
        const validate = attribute_2.UpdateAttributeValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { name, description, addOptions, removeOptions, priority, } = validate.data;
        await attribute_1.default.updateAttribute(attributeId, {
            name,
            description,
            addOptions,
            removeOptions,
            priority,
        });
        res.status(200).json({
            message: 'Attribute updated successfully',
        });
    }
}
exports.default = new AttributeController();
