import { Router } from "express";
import AttributeControllerV1 from "../../../api/admin/v1/attribute.controller";

const router = Router();

router.post('/attribute', AttributeControllerV1.createAttribute);
router.put('/attribute/:attributeId', AttributeControllerV1.updateAttribute);

export default router;