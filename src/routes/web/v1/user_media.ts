import { Router } from "express";
import UserMediaController from "../../../api/web/v1/user_media.controller";
import { validateAccessToken } from "../../../middlewares/auth";

const router = Router();

router.post('/user-media', validateAccessToken, UserMediaController.createMedia);
router.get('/user-media', validateAccessToken, UserMediaController.getMedia);
router.delete('/user-media/:id', validateAccessToken, UserMediaController.deleteMedia);

export default router;

