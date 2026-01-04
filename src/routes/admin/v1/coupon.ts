import { Router } from "express";
import CouponController from "../../../api/admin/v1/coupon.controller";

const router = Router();

router.post('/coupon', CouponController.createCoupon);
router.post('/promo-code', CouponController.createPromoCode);

export default router;