import { Router } from "express";
import UserController from "../../../api/admin/v1/user";

const router = Router();

router.get('/user/profile', UserController.getProfile);

export default router;