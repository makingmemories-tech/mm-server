import { Router } from "express";
import FontsController from "../../../api/web/v1/fonts.controller";

const router = Router();

router.get('/fonts', FontsController.getPaginatedFonts);

export default router;