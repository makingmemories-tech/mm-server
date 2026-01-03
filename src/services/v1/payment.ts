import { PAYMENT_STATUS } from "../../constants/payment";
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
        });
    }

    async markPaymentAsPaid(orderId: string) {
        return await Payments.findOneAndUpdate({ razorpayOrderId: orderId, status: PAYMENT_STATUS.PENDING }, {
            $set: {
                status: PAYMENT_STATUS.PAID,
            },
        }, {
            new: true,
        });
    }
}

export default new PaymentService();