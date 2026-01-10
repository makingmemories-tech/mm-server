import { Router } from 'express';
import CategoryRoutes from './category';
import AssetsRoutes from './assets';
import ProductRoutes from './product';
import AuthRoutes from './auth';
import AttributeRoutes from './attribute';
import CouponRoutes from './coupon';
import OrderRoutes from './order';
import UserRoutes from './user';
import { validateAccessToken, verifyAdmin } from '../../../middlewares/auth';

const router = Router();

router.use('/api/v1/admin',
    AuthRoutes,

    validateAccessToken,
    verifyAdmin,

    UserRoutes,
    CategoryRoutes,
    AssetsRoutes, 
    ProductRoutes, 
    AttributeRoutes,
    CouponRoutes,
    OrderRoutes,
);

export default router;