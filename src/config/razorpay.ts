import Razorpay from "razorpay";
import Env from "./env";

const RazorpayInstance = new Razorpay({
    key_id: Env.RAZORPAY_KEY,
    key_secret: Env.RAZORPAY_SECRET,
});

export default RazorpayInstance;