import { Types } from "mongoose";
import { AttributeOption } from "../../@types/attribute";
import Attributes from "../../models/attributes";

class AttributeService {
    async createAttribute(name: string, productId: string, options: AttributeOption[], priority: number, description?: string) {
        return await (new Attributes({
            name,
            description,
            productId,
            options,
            priority,
        }).save());
    }

    async updateAttribute(attributeId: string, options: {
        priority?: number;
        name?: string;
        description?: string;
        addOptions?: AttributeOption[];
        removeOptions?: string[];
    }) {
        const updatedItems: {
            name?: string;
            description?: string;
            priority?: number;
        } = {};
        if (options.name) updatedItems.name = options.name;
        if (options.description) updatedItems.description = options.description;
        if (options.priority) updatedItems.priority = options.priority;

        const updatedAddOptions = options.addOptions?.map((value) => ({
            ...value,
            _id: new Types.ObjectId(),
        }));

        const updatedRemoveOptions = options.removeOptions?.map((value) => new Types.ObjectId(value));

        return await Attributes.updateOne(
            { _id: attributeId },
            [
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
            ]
        );
    }

    async getAttributesByProductId(productId: string) {
        return await Attributes.find({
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

export default new AttributeService();