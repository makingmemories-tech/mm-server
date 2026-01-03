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

    async updatePaymentStatus(orderId: string, status: string) {
        return await Payments.findOneAndUpdate({ razorpayOrderId: orderId }, {
            $set: {
                status,
            },
        }, {
            new: true,
        });
    }
}

export default new PaymentService();