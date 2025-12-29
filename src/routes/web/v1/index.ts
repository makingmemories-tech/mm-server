import { Router } from 'express';
import AuthRoutes from './auth';
import UserRoutes from './user';
import ConfigRoutes from './config';
import ProductRoutes from './product';
import CategoryRoutes from './category';
import CartRoutes from './cart';

const router = Router();

router.use('/api/v1/web',
    AuthRoutes,
    UserRoutes,
    ConfigRoutes,
    ProductRoutes,
    CategoryRoutes,
    CartRoutes,
);

export default router;