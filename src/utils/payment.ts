import Env from "../config/env"

const getRazorpayOptions = ({
    amount,
    currency,
    orderId,
    userDetails,
    notes,
}: {
    amount: number;
    currency: string;
    orderId: string;
    userDetails?: {
        name?: string;
        email?: string;
        phone?: string;
    };
    notes?: Record<string, string>;
}) => {
    const { name, email, phone } = userDetails || {};
    return {
        key: Env.RAZORPAY_KEY,
        amount,
        currency,
        name: Env.RAZORPAY_BUSINESS_NAME,
        order_id: orderId,
        prefill: { //We recommend using the prefill parameter to auto-fill customer's contact information, especially their phone number
            name: name || '',
            email: email || '',
            contact: phone || '',
        },
        notes,
        theme: {
            color: '#360031',
        },
    }
}

export {
    getRazorpayOptions,
}