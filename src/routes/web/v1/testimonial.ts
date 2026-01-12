import { Router } from "express";
import TestimonialsControllerV1 from "../../../api/web/v1/testimonials.controller";

const router = Router();

router.get('/testimonials', TestimonialsControllerV1.getTestimonials);

export default router;