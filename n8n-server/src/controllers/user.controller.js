import { messageUser } from "../configs/messages.js";
import { ApiResponse } from "../configs/response.js";
import { userService } from "../service/user.service.js";

// Express 5 forwards rejected promises to the global error handler.
export const userController = {
  /* Auth */
  async login(req, res) {
    const { email, password } = req.validatedBody;

    return ApiResponse.OK(res, await userService.login(email, password));
  },

  verifyToken(req, res) {
    return ApiResponse.OK(res, { user: req.user });
  },

  /* Profile */
  profile(req, res) {
    return ApiResponse.OK(res, req.user);
  },

  async profileUpdate(req, res) {
    return ApiResponse.OK(res, await userService.updateProfile(req.user, req.validatedBody));
  },

  async changePassword(req, res) {
    const { old_password, new_password } = req.validatedBody;
    await userService.changePassword(req.user.id, old_password, new_password);

    return ApiResponse.OK(res, { message: messageUser.PASSWORD_CHANGED });
  },

  /* User management */
  async create(req, res) {
    return ApiResponse.Created(res, await userService.register(req.validatedBody));
  },

  async list(req, res) {
    return ApiResponse.OK(res, await userService.list(req.validatedQuery));
  },

  async getById(req, res) {
    return ApiResponse.OK(res, await userService.getManaged(req.params.id));
  },

  async update(req, res) {
    return ApiResponse.OK(res, await userService.updateManaged(req.params.id, req.validatedBody));
  },

  async remove(req, res) {
    await userService.removeManaged(req.params.id);

    return ApiResponse.OK(res, { message: messageUser.USER_DELETED });
  },
};
