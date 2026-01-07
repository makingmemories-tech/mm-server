import { Router } from "express";
import OrderController from "../../../api/admin/v1/order.controller";

const router = Router();

router.post('/orders', OrderController.getOrders);
router.put('/order/:orderId/shipping-link', OrderController.updateShippingLink);

export default router;