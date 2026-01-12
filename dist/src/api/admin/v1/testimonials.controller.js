"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const testimonial_1 = __importDefault(require("../../../services/v1/testimonial"));
class TestimonialsController {
    async createTestimonial(req, res) {
        const { name, text, rating } = req.body;
        const testimonial = await testimonial_1.default.createTestimonial(name, text, rating);
        res.status(200).json({
            message: 'Testimonial created successfully',
            data: testimonial,
        });
    }
    async updateTestimonial(req, res) {
        const { testimonialId } = req.params;
        const { name, text, rating } = req.body;
        const testimonial = await testimonial_1.default.updateTestimonial(testimonialId, name, text, rating);
        res.status(200).json({
            message: 'Testimonial updated successfully',
            data: testimonial,
        });
    }
    async deleteTestimonial(req, res) {
        const { testimonialId } = req.params;
        const testimonial = await testimonial_1.default.deleteTestimonial(testimonialId);
        res.status(200).json({
            message: 'Testimonial deleted successfully',
            data: testimonial,
        });
    }
    async getTestimonials(req, res) {
        const { page, limit } = req.query || {};
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (isNaN(pageNumber) || isNaN(limitNumber)) {
            return res.status(400).json({
                message: 'Invalid page or limit',
            });
        }
        const response = await testimonial_1.default.getTestimonials(pageNumber, limitNumber);
        res.status(200).json({
            message: 'Testimonials fetched successfully',
            data: response?.data,
            pagination: response?.paginator,
        });
    }
}
exports.default = new TestimonialsController();
