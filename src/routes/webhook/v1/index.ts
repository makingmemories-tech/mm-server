import { Router } from 'express';
import RazorpayWebhook from './_razorpay';

const router = Router();

router.use('/api/v1/webhook', RazorpayWebhook);

export default router;