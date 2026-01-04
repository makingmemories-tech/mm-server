import { Router } from 'express';

import AuthControllerV1 from '../../../api/admin/v1/auth.controller';

const router = Router();

router.post('/auth/login', AuthControllerV1.loginWithEmail);
router.post('/auth/logout', AuthControllerV1.logout);

export default router;