import { Types } from "mongoose";
import z from "zod";
import { PRODUCT_TYPE } from "../../../../constants/products";
import { MediaValidation } from "../../../../utils/validations";

const CreateProductValidation = z.object({
    title: z.string(),
    description: z.string(),
    categoryId: z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid category ID',
    }),
    type: z.string().refine((value) => Object.values(PRODUCT_TYPE).includes(value), {
        message: 'Invalid product type',
    }),
    media: z.array(MediaValidation),
    customizations: z.array(MediaValidation),
    priceDetails: z.object({
        price: z.number(),
        currencyCode: z.string(),
    }),
    specifications: z.array(z.object({
        name: z.string(),
        value: z.string(),
    })).optional(),
    inventory: z.number().optional(),
    isFeatured: z.boolean().optional(),
    taxValue: z.number().optional(),
    perLayerPriceDetails: z.object({
        price: z.number(),
        currencyCode: z.string(),
    }).optional(),
});

const CreateVariantProductValidation = z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    priceDetails: z.object({
        price: z.number(),
        currencyCode: z.string(),
    }).optional(),
    perLayerPriceDetails: z.object({
        price: z.number(),
        currencyCode: z.string(),
    }).optional(),
    media: z.array(MediaValidation).optional(),
    customizations: z.array(MediaValidation).optional(),
    specifications: z.array(z.object({
        name: z.string(),
        value: z.string(),
    })).optional(),

    groupingAttributes: z.array(z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid attribute ID',
    })),
});

export {
    CreateProductValidation,
    CreateVariantProductValidation,
}