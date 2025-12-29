import { Types } from "mongoose";
import z from "zod";
import { PRODUCT_TYPE } from "../../../../constants/products";

const CreateProductValidation = z.object({
    title: z.string(),
    description: z.string(),
    categoryId: z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid category ID',
    }),
    type: z.string().refine((value) => Object.values(PRODUCT_TYPE).includes(value), {
        message: 'Invalid product type',
    }),
    media: z.array(z.object({
        url: z.string(),
        key: z.string(),
        isThumbnail: z.boolean().optional(),
        dimensions: z.object({
            width: z.number().optional(),
            height: z.number().optional(),
        }).optional(),
    })),
    customizations: z.array(z.object({
        url: z.string(),
        key: z.string(),
        isThumbnail: z.boolean().optional(),
        dimensions: z.object({
            width: z.number().optional(),
            height: z.number().optional(),
        }).optional(),
    })),
    priceDetails: z.object({
        price: z.number(),
        currencyCode: z.string(),
    }),
    specifications: z.array(z.object({
        name: z.string(),
        value: z.string(),
    })).optional(),
});

export {
    CreateProductValidation,
}