import { Router } from 'express';
import AdminV1Routes from './admin/v1/index';
import WebV1Routes from './web/v1/index';
import WebhookV1Routes from './webhook/v1/index';

const router = Router();

router.use(AdminV1Routes, WebV1Routes, WebhookV1Routes);

export default router;