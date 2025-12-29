import z from "zod";

const MediaValidation = z.object({
    url: z.string(),
    key: z.string(),
    isThumbnail: z.boolean().optional(),
    dimensions: z.object({
        width: z.number().optional(),
        height: z.number().optional(),
    }).optional(),
});

export {
    MediaValidation,
}