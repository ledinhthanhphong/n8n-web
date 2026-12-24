import express from "express";

import { userController } from "../controllers/user.controller.js";
import { adminTokenRequired, allTokenRequired } from "../middlewares/auth.middleware.js";
import { validateQuery, validateRequest } from "../middlewares/validate.middleware.js";
import {
  userChangePassRequest,
  userCreateRequest,
  userListRequest,
  userLoginRequest,
  userUpdateProfileRequest,
  userUpdateRequest,
} from "../requests/user.request.js";

const router = express.Router();

/* Public */
router.post("/login", validateRequest(userLoginRequest), userController.login);
router.post("/", validateRequest(userCreateRequest), userController.create);

/* Signed in */
router.get("/verify-token", allTokenRequired, userController.verifyToken);
router.get("/profile", allTokenRequired, userController.profile);
router.put(
  "/profile",
  allTokenRequired,
  validateRequest(userUpdateProfileRequest),
  userController.profileUpdate,
);
router.put(
  "/change-password",
  allTokenRequired,
  validateRequest(userChangePassRequest),
  userController.changePassword,
);

/* Admin */
router.use(adminTokenRequired);

router.get("/", validateQuery(userListRequest), userController.list);
router.get("/:id", userController.getById);
router.put("/:id", validateRequest(userUpdateRequest), userController.update);
router.delete("/:id", userController.remove);

export default router;
