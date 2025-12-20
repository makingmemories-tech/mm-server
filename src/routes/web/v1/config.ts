import { Router } from 'express';

import ConfigControllerV1 from '../../../api/web/v1/config.controller';

const router = Router();

router.get('/config/product-listing', ConfigControllerV1.getProductListingConfig);

export default router;