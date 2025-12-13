import { Router } from 'express';
import AuthRoutes from './auth';
import UserRoutes from './user';

const router = Router();

router.use('/api/v1/web', AuthRoutes, UserRoutes);

export default router;