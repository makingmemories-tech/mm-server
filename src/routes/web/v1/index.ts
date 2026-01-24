import { Router } from 'express';
import AuthRoutes from './auth';
import UserRoutes from './user';
import ConfigRoutes from './config';
import ProductRoutes from './product';
import CategoryRoutes from './category';
import CartRoutes from './cart';
import AddressRoutes from './address';
import PaymentRoutes from './payment';
import OrderRoutes from './order';
import CouponRoutes from './coupon';
import TestimonialRoutes from './testimonial';
import DesignRoutes from './design';
import AssetsRoutes from './assets';
import UserMediaRoutes from './user_media';
import FontsRoutes from './fonts';

const router = Router();

router.use('/api/v1/web',
    AuthRoutes,
    UserRoutes,
    ConfigRoutes,
    ProductRoutes,
    CategoryRoutes,
    CartRoutes,
    AddressRoutes,
    PaymentRoutes,
    OrderRoutes,
    CouponRoutes,
    TestimonialRoutes,
    DesignRoutes,
    AssetsRoutes,
    UserMediaRoutes,
    FontsRoutes,
);

export default router;