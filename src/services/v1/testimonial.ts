import Testimonials from "../../models/testimonials";

class TestimonialService {
    async createTestimonial(name: string, text: string, rating?: number) {
        return await (new Testimonials({
            name,
            text,
            rating,
        }).save());
    }

    async updateTestimonial(testimonialId: string, name: string, text: string, rating: number) {
        return await Testimonials.updateOne({ _id: testimonialId }, {
            $set: {
                name,
                text,
                rating,
            },
        });
    }

    async deleteTestimonial(testimonialId: string) {
        return await Testimonials.deleteOne({ _id: testimonialId });
    }

    async getTestimonials(skip: number, limit: number) {
        return await Testimonials.paginate({}, {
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

export default new TestimonialService();