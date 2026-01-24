import { Request, Response } from "express";
import FontsService from "../../../services/v1/fonts";

class FontsController {
    async getPaginatedFonts(req: Request, res: Response) {
        let {
            page = 1,
            limit = 10,
            search,
        } = req.query || {};
        if (Number(limit) > 50) limit = 50;
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (isNaN(pageNumber) || isNaN(limitNumber)) {
            return res.status(400).json({
                message: 'Invalid page or limit',
            });
        }
        if (search && typeof search !== 'string') {
            return res.status(400).json({
                message: 'Invalid search',
            });
        }
        const response = await FontsService.getPaginatedFonts(pageNumber, limitNumber, (search) ? {
            family: {
                $regex: search,
                $options: 'i',
            }
        } : undefined);
        res.status(200).json({
            data: response?.data,
            pagination: response?.paginator,
        });
    }
}

export default new FontsController();