import { Router } from 'express';

import CategoryControllerV1 from '../../../api/web/v1/category.controller';

const router = Router();

router.get('/categories', CategoryControllerV1.getCategories);

export default router;