import { Router } from 'express';
import CategoryRoutes from './category';
import AssetsRoutes from './assets';
import ProductRoutes from './product';
import AuthRoutes from './auth';

const router = Router();

router.use('/api/v1/admin', CategoryRoutes, AssetsRoutes, ProductRoutes, AuthRoutes);

export default router;