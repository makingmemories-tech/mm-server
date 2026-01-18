import { Types } from "mongoose";
import z from "zod";

const AddToCartValidation = z.object({
    productId: z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid product ID',
    }),
    designId: z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid design ID',
    }),
    quantity: z.number().min(1),
});

const UpdateCartItemValidation = z.object({
    quantity: z.number().min(1).optional(),
});

export {
    AddToCartValidation,
    UpdateCartItemValidation,
}