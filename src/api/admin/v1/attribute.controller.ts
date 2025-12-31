import { Request, Response } from "express";
import AttributeService from "../../../services/v1/attribute";
import { CreateAttributeValidation, UpdateAttributeValidation } from "./validations/attribute";
import { Types } from "mongoose";

class AttributeController {
    async createAttribute(req: Request, res: Response) {
        const validate = CreateAttributeValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }

        const {
            productId,
            name,
            description,
            options,
            priority,
        } = validate.data;

        const attribute = await AttributeService.createAttribute(name, productId, options, priority, description);
        res.status(200).json({
            message: 'Attribute created successfully',
            data: attribute,
        });
    }

    async updateAttribute(req: Request, res: Response) {
        const attributeId = req.params?.attributeId;
        if (!attributeId || !Types.ObjectId.isValid(attributeId)) {
            return res.status(400).json({
                message: 'Invalid attribute ID',
            });
        }

        const validate = UpdateAttributeValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }

        const {
            name,
            description,
            addOptions,
            removeOptions,
            priority,
        } = validate.data;

        await AttributeService.updateAttribute(attributeId, {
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

export default new AttributeController();