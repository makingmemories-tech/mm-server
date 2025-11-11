import { Router } from 'express';
import AdminV1Routes from './admin/v1/index';

const router = Router();

router.use(AdminV1Routes);

export default router;