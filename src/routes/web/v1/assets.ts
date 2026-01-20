import { Router } from "express";
import AssetsController from "../../../api/web/v1/asset.controller";
import { validateAccessToken } from "../../../middlewares/auth";

const router = Router();

router.post('/asset/temporary-upload-url', validateAccessToken, AssetsController.generateTemporaryUploadUrl);

export default router;