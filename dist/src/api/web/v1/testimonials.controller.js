"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const testimonial_1 = __importDefault(require("../../../services/v1/testimonial"));
class TestimonialsController {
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
