import { Router } from "express";

import CartControllerV1 from "../../../api/web/v1/cart.controller";
import { validateAccessToken } from "../../../middlewares/auth";

const router = Router();

router.post('/cart', validateAccessToken, CartControllerV1.addToCart);
router.get('/cart', validateAccessToken, CartControllerV1.getCart);
router.delete('/cart/:cartItemId', validateAccessToken, CartControllerV1.removeFromCart);
router.put('/cart/:cartItemId', validateAccessToken, CartControllerV1.updateCartItem);

export default router;