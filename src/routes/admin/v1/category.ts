import { Router } from 'express';

import CategoryControllerV1 from '../../../api/admin/v1/category.controller';

const router = Router();

router.post('/category/create', CategoryControllerV1.createCategory);
router.put('/category/update', CategoryControllerV1.updateCategory);
router.get('/category', CategoryControllerV1.getCategories);

export default router;