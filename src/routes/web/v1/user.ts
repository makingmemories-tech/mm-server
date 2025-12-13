import { Router } from 'express';

import UserControllerV1 from '../../../api/web/v1/user.controller';
import { validateAccessToken } from '../../../middlewares/auth';

const router = Router();

router.get('/user', validateAccessToken, UserControllerV1.getUser);

export default router;