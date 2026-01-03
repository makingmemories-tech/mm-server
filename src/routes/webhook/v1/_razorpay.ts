import { Router } from "express";
import PaymentGatewayWebhook from "../../../api/webhooks/v1/payment_gateway";
import { validateRazorpayWebhook } from "../../../middlewares/_razorpay";

const router = Router();

router.post('/razorpay', validateRazorpayWebhook, PaymentGatewayWebhook.handleWebhook);

export default router;