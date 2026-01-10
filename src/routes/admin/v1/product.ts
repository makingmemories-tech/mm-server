import { Router } from 'express';

import ProductControllerV1 from '../../../api/admin/v1/product.controller';

const router = Router();

router.put('/product/:productId', ProductControllerV1.updateProduct);
router.get('/product/:productId', ProductControllerV1.getProductDetails);
router.post('/product/:productId/variant', ProductControllerV1.createVariantProduct);
router.post('/product', ProductControllerV1.createProduct);
router.get('/products', ProductControllerV1.getProducts);

export default router;