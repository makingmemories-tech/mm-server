import { Router } from "express";
import PaymentGatewayController from "../../../api/web/v1/payment_gateway.controller";
import { validateAccessToken } from "../../../middlewares/auth";

const router = Router();

router.get('/payment/order', validateAccessToken, PaymentGatewayController.createOrder);

export default router;