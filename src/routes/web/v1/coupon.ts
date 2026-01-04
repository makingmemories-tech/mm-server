import { Router } from "express";
import CouponController from "../../../api/web/v1/coupon.controller";
import { validateAccessToken } from "../../../middlewares/auth";

const router = Router();

router.get('/coupon/validate', validateAccessToken, CouponController.validatePromoCode);

export default router;