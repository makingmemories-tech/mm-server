import { Router } from 'express';
import CategoryRoutes from './category';
import AssetsRoutes from './assets';
import ProductRoutes from './product';

const router = Router();

router.use('/api/v1/admin', CategoryRoutes, AssetsRoutes, ProductRoutes);

export default router;