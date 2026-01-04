import { Router } from 'express';
import CategoryRoutes from './category';
import AssetsRoutes from './assets';
import ProductRoutes from './product';
import AuthRoutes from './auth';
import AttributeRoutes from './attribute';
import CouponRoutes from './coupon';

const router = Router();

router.use('/api/v1/admin',
    CategoryRoutes,
    AssetsRoutes, 
    ProductRoutes, 
    AuthRoutes, 
    AttributeRoutes,
    CouponRoutes,
);

export default router;