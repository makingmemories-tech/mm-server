import { Router } from 'express';
import AuthRoutes from './auth';
import UserRoutes from './user';
import ConfigRoutes from './config';
import ProductRoutes from './product';
import CategoryRoutes from './category';

const router = Router();

router.use('/api/v1/web', AuthRoutes, UserRoutes, ConfigRoutes, ProductRoutes, CategoryRoutes);

export default router;