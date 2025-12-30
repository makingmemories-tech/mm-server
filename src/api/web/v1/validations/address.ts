import z from "zod";

const AddAddressValidation = z.object({
    name: z.string().min(1),
    phoneNumber: z.object({
        code: z.string().min(1),
        digits: z.string().min(1),
    }),
    country: z.string().min(1),
    state: z.string().min(1),
    city: z.string().min(1),
    address: z.string().min(1),
    pincode: z.string().min(1),
    isDefault: z.boolean().optional(),
});

const UpdateAddressValidation = z.object({
    name: z.string().min(1).optional(),
    phoneNumber: z.object({
        code: z.string().min(1),
        digits: z.string().min(1),
    }).optional(),
    country: z.string().min(1).optional(),
    state: z.string().min(1).optional(),
    city: z.string().min(1).optional(),
    address: z.string().min(1).optional(),
    pincode: z.string().min(1).optional(),
});

export {
    AddAddressValidation,
    UpdateAddressValidation,
}