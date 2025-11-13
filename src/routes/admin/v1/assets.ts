import { Router } from 'express';

import AssetsControllerV1 from '../../../api/admin/v1/assets.controller';

const router = Router();

router.post('/assets/signed-url', AssetsControllerV1.generateSignedUrl);

export default router;