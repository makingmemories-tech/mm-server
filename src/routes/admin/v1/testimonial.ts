import { Router } from "express";
import TestimonialsControllerV1 from "../../../api/admin/v1/testimonials.controller";

const router = Router();

router.post('/testimonial', TestimonialsControllerV1.createTestimonial);
router.put('/testimonial/:testimonialId', TestimonialsControllerV1.updateTestimonial);
router.delete('/testimonial/:testimonialId', TestimonialsControllerV1.deleteTestimonial);
router.get('/testimonials', TestimonialsControllerV1.getTestimonials);

export default router;