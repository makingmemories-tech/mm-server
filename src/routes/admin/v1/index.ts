import { Router } from 'express';
import CategoryRoutes from './category';
import AssetsRoutes from './assets';

const router = Router();

router.use('/api/v1/admin', CategoryRoutes, AssetsRoutes);

export default router;