import { Pricing } from "../../@types/pricing";
import { PAYMENT_STATUS } from "../../constants/payment";
import Payments from "../../models/payment";

class PaymentService {
    async createPayment(userId: string, priceDetails: Pricing, status: string, addressId: string, razorpayOrderId: string, couponData?: {
        appliedCouponId: string,
        appliedPromoCodeId: string,
    }) {
        return await (new Payments({
            userId,
            priceDetails,
            status,
            addressId,
            razorpayOrderId,
            appliedCouponId: couponData?.appliedCouponId,
            appliedPromoCodeId: couponData?.appliedPromoCodeId,
        }).save());
    }

    async updatePaymentStatus(orderId: string, status: string) {
        return await Payments.findOneAndUpdate({ razorpayOrderId: orderId }, {
            $set: {
                status,
            },
        });
    }

    async markPaymentAsPaid(orderId: string, razorpayPaymentId?: string) {
        return await Payments.findOneAndUpdate({ razorpayOrderId: orderId, status: PAYMENT_STATUS.PENDING }, {
            $set: {
                status: PAYMENT_STATUS.PAID,
                razorpayPaymentId,
            },
        }, {
            new: true,
        });
    }

    async getPaymentByRazorpayOrderId(razorpayOrderId: string) {
        return await Payments.findOne({ razorpayOrderId });
    }

    async validateAddressIdReference(addressId: string) {
        return await Payments.exists({ addressId });
    }
}

export default new PaymentService();