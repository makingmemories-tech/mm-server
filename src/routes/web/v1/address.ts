import { Router } from "express";
import AddressController from "../../../api/web/v1/address.controller";
import { validateAccessToken } from "../../../middlewares/auth";

const router = Router();

router.post('/address', validateAccessToken, AddressController.addAddress);
router.put('/address/:addressId', validateAccessToken, AddressController.updateAddress);
router.patch('/address/:addressId/default', validateAccessToken, AddressController.setDefaultAddress);
router.get('/addresses', validateAccessToken, AddressController.getAddresses);

export default router;