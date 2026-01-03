"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PaymentGatewayWebhook {
    async handleWebhook(req, res) {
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
exports.default = new PaymentGatewayWebhook();
