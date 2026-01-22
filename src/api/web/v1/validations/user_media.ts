import z from "zod";

const CreateUserMediaValidation = z.object({
    url: z.string(),
    name: z.string().min(1),
    dimensions: z.object({
        width: z.number().optional(),
        height: z.number().optional(),
    }).optional(),
});

const GetUserMediaQueryValidation = z.object({
    page: z.string().optional().transform((val) => parseInt(val || "1", 10)),
    limit: z.string().optional().transform((val) => Math.min(parseInt(val || "20", 10), 50)),
});

export {
    CreateUserMediaValidation,
    GetUserMediaQueryValidation,
};

