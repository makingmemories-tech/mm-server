import { Router } from "express";
import AttributeControllerV1 from "../../../api/admin/v1/attribute.controller";

const router = Router();

router.post('/attribute', AttributeControllerV1.createAttribute);

export default router;