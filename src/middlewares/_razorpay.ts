import { Request, Response, NextFunction } from "express";
import crypto from "crypto";
import Env from "../config/env";

const validateRazorpayWebhook = (req: Request, res: Response, next: NextFunction) => {
    const signature = req.headers['x-razorpay-signature'];
    if (!signature) {
        return res.status(400).json({
            message: 'Signature is required',
        });
    }

    const hmac = crypto.createHmac('sha256', Env.RAZORPAY_WEBHOOK_SECRET || '');
    hmac.update(JSON.stringify(req.body));
    const calculatedSignature = hmac.digest('hex');
    if (calculatedSignature !== signature) {
        return res.status(400).json({
            message: 'Invalid signature',
        });
    }
    next();
}

export {
    validateRazorpayWebhook,
};