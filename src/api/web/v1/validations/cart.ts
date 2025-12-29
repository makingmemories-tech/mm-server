import { Types } from "mongoose";
import z from "zod";
import { MediaValidation } from "../../../../utils/validations";

const AddToCartValidation = z.object({
    productId: z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid product ID',
    }),
    quantity: z.number().min(1),
    customizedMedia: z.array(MediaValidation).optional(),
});

const UpdateCartItemValidation = z.object({
    quantity: z.number().min(1).optional(),
    addCustomizedMedia: z.array(MediaValidation).optional(),
    removeCustomizedMedia: z.array(z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid media ID',
    })).optional(),
});

export {
    AddToCartValidation,
    UpdateCartItemValidation,
}