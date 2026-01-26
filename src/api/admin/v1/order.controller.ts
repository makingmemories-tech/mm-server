import { Request, Response } from "express";
import OrderService from "../../../services/v1/order";
import { Types } from "mongoose";

class OrderController {
    async getOrders(req: Request, res: Response) {
        const { page = 1, limit = 10, userId } = req.query || {};
        if (userId && (typeof userId !== 'string' || !Types.ObjectId.isValid(userId))) {
            return res.status(400).json({
                message: 'Invalid user ID',
            });
        }
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (isNaN(pageNumber) || isNaN(limitNumber)) {
            return res.status(400).json({
                message: 'Invalid page or limit',
            });
        }
        const response = await OrderService.getAllOrders(pageNumber, limitNumber, userId);

        res.status(200).json({
            message: 'Orders fetched successfully',
            data: response?.data,
            pagination: response?.paginator,
        });
    }

    async updateShippingLink(req: Request, res: Response) {
        const { orderId } = req.params;
        if (!orderId || !Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                message: 'Invalid order ID',
            });
        }
        const { shippingLink } = req.body;
        await OrderService.updateShippingLink(orderId, shippingLink);
        res.status(200).json({
            message: 'Shipping link updated successfully',
        });
    }
}

export default new OrderController();