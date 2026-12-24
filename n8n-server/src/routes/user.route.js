import express from "express";

import { userController } from "../controllers/index.js";
import { allTokenRequired, adminTokenRequired } from "../middlewares/auth.middleware.js";
import { validateQuery, validateRequest } from "../middlewares/validate.middleware.js";
import {
  userListRequest,
  userLoginRequest,
  userUpdateProfileRequest,
  userUpdateRequest,
  userCreateRequest,
  userChangePassRequest,
} from "../requests/user.request.js";

const router = express.Router();

router.get(
  "/verify-token",
  allTokenRequired,
  userController.verifyToken
);

router.post(
  "/login",
  validateRequest(userLoginRequest),
  userController.login
);

router.get(
  "/profile",
  allTokenRequired,
  userController.profile
);

router.put(
  "/profile",
  allTokenRequired,
  validateRequest(userUpdateProfileRequest),
  userController.profileUpdate
);

router.put(
  "/change-password",
  allTokenRequired,
  validateRequest(userChangePassRequest),
  userController.changePassword
);

router.get(
  "/",
  adminTokenRequired,
  validateQuery(userListRequest),
  userController.list
);

router.post(
  "/",
  validateRequest(userCreateRequest),
  userController.create
);

router.get(
  "/:id",
  adminTokenRequired,
  userController.getById
);

router.put(
  "/:id",
  adminTokenRequired,
  validateRequest(userUpdateRequest),
  userController.update
);

router.delete(
  "/:id",
  adminTokenRequired,
  userController.remove
);

export default router;