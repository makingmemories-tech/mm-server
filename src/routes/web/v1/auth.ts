import { Router } from 'express';

import AuthControllerV1 from '../../../api/web/v1/auth.controller';

const router = Router();

router.post('/auth/signup', AuthControllerV1.signupWithEmail);
router.post('/auth/login', AuthControllerV1.loginWithEmail);
router.post('/auth/social-login', AuthControllerV1.socialLogin);
router.get('/auth/refresh-access-token', AuthControllerV1.refreshAccessToken);
router.post('/auth/logout', AuthControllerV1.logout);

export default router;