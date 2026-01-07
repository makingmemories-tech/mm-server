import { Router } from "express";
import CouponController from "../../../api/admin/v1/coupon.controller";

const router = Router();

router.post('/coupon', CouponController.createCoupon);
router.post('/promo-code', CouponController.createPromoCode);
router.put('/coupon', CouponController.updateCoupon);
router.put('/promo-code', CouponController.updatePromoCode);
router.get('/coupons', CouponController.getCoupons);
router.get('/promo-codes', CouponController.getPromoCodes);

export default router;