import { Router } from "express";
import UserController from "../../../api/admin/v1/user.controller";

const router = Router();

router.get('/user/profile', UserController.getProfile);
router.post('/users', UserController.getUsers);

export default router;