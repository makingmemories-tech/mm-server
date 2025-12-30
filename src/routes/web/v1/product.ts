import { Router } from 'express';

import ProductControllerV1 from '../../../api/web/v1/product.controller';

const router = Router();

router.post('/products/search', ProductControllerV1.getProducts);
router.get('/products/featured', ProductControllerV1.getFeaturedProducts);
router.get('/product/:productId', ProductControllerV1.getProductDetails);

export default router;