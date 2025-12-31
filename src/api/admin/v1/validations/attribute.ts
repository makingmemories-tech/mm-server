import { Types } from "mongoose";
import z from "zod";
import { MediaValidation } from "../../../../utils/validations";

const AttributeOptionValidation = z.union([
    z.object({
      value: z.string().min(1),
    }),
    z.object({
      color: z.string().min(1),
    }),
    z.object({
      media: MediaValidation,
    }),
]);

const CreateAttributeValidation = z.object({
    productId: z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid product ID',
    }),
    name: z.string(),
    description: z.string().optional(),
    options: z.array(AttributeOptionValidation),
    priority: z.number(),
});

const UpdateAttributeValidation = z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    addOptions: z.array(AttributeOptionValidation).optional(),
    removeOptions: z.array(z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid option ID',
    })).optional(),
    priority: z.number().optional(),
});

export {
    CreateAttributeValidation,
    UpdateAttributeValidation,
}