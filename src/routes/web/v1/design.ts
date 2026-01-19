import { Router } from "express";
import DesignControllerV1 from "../../../api/web/v1/design.controller";
import { validateAccessToken } from "../../../middlewares/auth";

const router = Router();

router.post('/design/:productId', validateAccessToken, DesignControllerV1.createOrUpdateDesign);
router.get('/design/:productId', validateAccessToken, DesignControllerV1.getDesign);

export default router;