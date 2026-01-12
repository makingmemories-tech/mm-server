import { Request, Response } from "express";
import TestimonialService from "../../../services/v1/testimonial";

class TestimonialsController {
    async getTestimonials(req: Request, res: Response) {
        const { page, limit } = req.query || {};
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (isNaN(pageNumber) || isNaN(limitNumber)) {
            return res.status(400).json({
                message: 'Invalid page or limit',
            });
        }
        const response = await TestimonialService.getTestimonials(pageNumber, limitNumber);
        res.status(200).json({
            message: 'Testimonials fetched successfully',
            data: response?.data,
            pagination: response?.paginator,
        });
    }
}

export default new TestimonialsController();