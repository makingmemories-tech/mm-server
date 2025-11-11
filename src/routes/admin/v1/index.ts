import { Router } from 'express';
import CategoryRoutes from './category';

const router = Router();

router.use('/api/v1/admin', CategoryRoutes);

export default router;