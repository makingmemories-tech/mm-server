import { Request, Response } from "express";

class PaymentGatewayWebhook {
    async handleWebhook(req: Request, res: Response) {
        const payload = JSON.parse(req.body);
        // const event = payload.event;

        console.log(payload);
        // switch (event) {
        // }

        res.status(200).json({
            message: 'Webhook received',
        });
    }
}

export default new PaymentGatewayWebhook();