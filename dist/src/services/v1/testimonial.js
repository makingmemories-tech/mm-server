"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const testimonials_1 = __importDefault(require("../../models/testimonials"));
class TestimonialService {
    async createTestimonial(name, text, rating) {
        return await (new testimonials_1.default({
            name,
            text,
            rating,
        }).save());
    }
    async updateTestimonial(testimonialId, name, text, rating) {
        return await testimonials_1.default.updateOne({ _id: testimonialId }, {
            $set: {
                name,
                text,
                rating,
            },
        });
    }
    async deleteTestimonial(testimonialId) {
        return await testimonials_1.default.deleteOne({ _id: testimonialId });
    }
    async getTestimonials(skip, limit) {
        return await testimonials_1.default.paginate({}, {
            skip,
            limit,
            lean: true,
            sort: {
                createdAt: -1,
            },
            projection: {
                _id: 1,
                name: 1,
                text: 1,
                rating: 1,
                createdAt: 1,
            },
        });
    }
}
exports.default = new TestimonialService();
