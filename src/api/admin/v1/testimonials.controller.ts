import { Request, Response } from "express";
import TestimonialService from "../../../services/v1/testimonial";

class TestimonialsController {
    async createTestimonial(req: Request, res: Response) {
        const { name, text, rating } = req.body;
        const testimonial = await TestimonialService.createTestimonial(name, text, rating);
        res.status(200).json({
            message: 'Testimonial created successfully',
            data: testimonial,
        });
    }

    async updateTestimonial(req: Request, res: Response) {
        const { testimonialId } = req.params;
        const { name, text, rating } = req.body;
        const testimonial = await TestimonialService.updateTestimonial(testimonialId, name, text, rating);
        res.status(200).json({
            message: 'Testimonial updated successfully',
            data: testimonial,
        });
    }
    
    async deleteTestimonial(req: Request, res: Response) {
        const { testimonialId } = req.params;
        const testimonial = await TestimonialService.deleteTestimonial(testimonialId);
        res.status(200).json({
            message: 'Testimonial deleted successfully',
            data: testimonial,
        });
    }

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