import { Router } from "express";
import OrderController from "../../../api/web/v1/order.controller";
import { validateAccessToken } from "../../../middlewares/auth";

const router = Router();

router.get('/orders', validateAccessToken, OrderController.getOrders);
router.get('/orders/:orderId/products', validateAccessToken, OrderController.getAssociatedProducts);

export default router;