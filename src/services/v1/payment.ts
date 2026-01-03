import Payments from "../../models/payment";

class PaymentService {
    async createPayment(userId: string, amount: number, currency: string, status: string, addressId: string, razorpayOrderId: string) {
        return await (new Payments({
            userId,
            amount,
            currency,
            status,
            addressId,
            razorpayOrderId,
        }).save());
    }
}

export default new PaymentService();