import RazorpayInstance from "../../config/razorpay";
import { CreateOrderPayload } from "../../@types/_razorpay";

class RazorpayService {
    async createOrder({
        amount,
        currency,
        notes,
    }: CreateOrderPayload) {
        return await RazorpayInstance.orders.create({
            amount,
            currency,
            notes,
        });
    }
}

export default new RazorpayService();