import z from "zod";
import { MediaValidation } from "../../../../utils/validations";

const CreateOrUpdateDesignValidation = z.object({
    layers: z.string().optional().default('[]'),
    thumbnails: z.array(MediaValidation).optional().default([]),
});

export {
    CreateOrUpdateDesignValidation,
}