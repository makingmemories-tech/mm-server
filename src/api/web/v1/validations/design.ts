import z from "zod";
import { MediaValidation } from "../../../../utils/validations";

const CreateOrUpdateDesignValidation = z.object({
    layers: z.array(z.any()).optional().default([]),
    thumbnails: z.array(MediaValidation).optional().default([]),
});

export {
    CreateOrUpdateDesignValidation,
}