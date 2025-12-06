import { Router } from 'express';

import CategoryControllerV1 from '../../../api/admin/v1/category.controller';

const router = Router();

router.put('/category/:categoryId', CategoryControllerV1.updateCategory);
router.post('/category', CategoryControllerV1.createCategory);
router.get('/categories', CategoryControllerV1.getCategories);

export default router;