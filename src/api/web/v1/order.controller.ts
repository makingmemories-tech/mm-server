import { Request, Response } from "express";
import { Types } from "mongoose";
import OrderService from "../../../services/v1/order";
import CartService from "../../../services/v1/cart";

class OrderController {
    async getOrders(req: Request, res: Response) {
        const userId = req.user?._id;
        if (!userId || !Types.ObjectId.isValid(userId)) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        let {
            limit = 15,
            page = 1,
        } = req.query || {};

        // const skip = (Number(page) - 1) * Number(limit);
        if (Number(limit) > 50) limit = 50;

        const orders = await OrderService.getOrders(userId, Number(page), Number(limit) + 1);

        res.status(200).json({
            data: orders?.data,
            pagination: orders?.paginator,
        });
    }

    async getAssociatedProducts(req: Request, res: Response) {
        const { orderId } = req.params;
        if (!orderId || !Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                message: 'Invalid order ID',
            });
        }

        const order = await OrderService.getOrderById(orderId);

        if (!order) {
            return res.status(404).json({
                message: 'Order not found',
            });
        }

        const products = await CartService.getCartByPaymentIdAndUserId(order?.paymentId, order?.userId, true, true);

        res.status(200).json({
            data: products,
        });
    }
}

export default new OrderController();