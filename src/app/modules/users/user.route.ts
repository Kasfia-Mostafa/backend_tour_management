/* eslint-disable @typescript-eslint/no-unused-vars */
import { Router } from "express";
import { UserControllers } from "./user.controller";
import { createUserZodSchema } from "./user.validation";
import { validateRequest } from "../../middlewares/valiadateRequest";
import { cheakAuthentication } from "../../middlewares/cheakAuthentication";
import { Role } from "./user.interface";

const router = Router();

router.post(
  "/register",
  validateRequest(createUserZodSchema),
  UserControllers.createUser,
);

router.patch(
  "/:id",
  cheakAuthentication(...Object.values(Role)),
  UserControllers.updateUser,
);

router.get(
  "/all-users",
  cheakAuthentication(Role.ADMIN, Role.SUPER_ADMIN),
  UserControllers.getAllUsers,
);

export const UserRoutes = router;
