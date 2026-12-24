import _ from "lodash";

import { ApiResponse } from "../configs/response.js";
import { CONSTANTS } from "../configs/constants.js";
import {
  generateRandomSalt,
  hashPassword,
  verifyPassword,
} from "../utils/hash.util.js";
import { jwtEncode } from "../utils/jwt.util.js";
import { logError } from "../configs/logger.js";
import { messageUser } from "../configs/messages.js";
import { User } from "../models/user.model.js";
import { USER_ROLE, USER_STATUS } from "../configs/enum.js";
import userService from "../service/user.service.js";

const initAdminUser = async () => {
  try {
    // Check if admin user already exists
    const existingAdmin = await userService.findOne({ role: "admin" });
    if (existingAdmin) {
      return;
    }

    const randomSalt = generateRandomSalt();
    const hashedPass = await hashPassword("admin@example.com", randomSalt);

    // Default admin credentials
    const adminData = new User({
      email: "admin@example.com",
      salt: randomSalt,
      password: hashedPass,
      first_name: "System",
      last_name: "Administrator",
      display_name: "System Administrator",
      role: "admin",
    });

    // TODO: Create admin user in database
    const adminSaved = await userService.save(adminData);
  } catch (error) {
    logError(error);
  }
};

// ===== AUTH =====
const login = async (req, res) => {
  try {
    const user = await userService.findByEmailForAuth(req.body.email);
    if (!user) return ApiResponse.NotFound(res, messageUser.USER_LOGIN_FAILED);

    if (user.status === USER_STATUS.INACTIVE) {
      return ApiResponse.Forbidden(res, messageUser.USER_INACTIVE);
    }

    const isValid = await verifyPassword(
      req.body.password,
      user.password,
      user.salt,
    );
    if (!isValid)
      return ApiResponse.BadRequest(res, messageUser.USER_LOGIN_FAILED);

    user.password = undefined;
    user.salt = undefined;

    const access_token = jwtEncode(
      {
        sub: user.id,
        email: user.email,
        role: user.role,
        iat: Math.floor(Date.now() / 1000),
      },
      CONSTANTS.JWT_SECRET_KEY,
      CONSTANTS.JWT_EXPIRES_SIGNIN,
    );

    return ApiResponse.OK(res, { user, access_token });
  } catch (error) {
    ApiResponse.InternalServerError(res, error);
  }
};

const verifyToken = (req, res) => {
  return ApiResponse.OK(res, { user: req.user });
};

// ===== USER =====
// Express 5 forwards rejected promises to the global error handler.
const create = async (req, res) => {
  const { full_name, password, ...data } = req.validatedBody;
  const salt = generateRandomSalt();

  const user = await userService.create({
    ...data,
    display_name: full_name,
    salt,
    password: await hashPassword(password, salt),
    role: USER_ROLE.USER,
  });

  return ApiResponse.Created(res, user);
};

const list = async (req, res) => {
  return ApiResponse.OK(res, await userService.list(req.validatedQuery));
};

const getById = async (req, res) => {
  return ApiResponse.OK(res, await userService.getManaged(req.params.id));
};

const update = async (req, res) => {
  return ApiResponse.OK(res, await userService.updateManaged(req.params.id, req.validatedBody));
};

const remove = async (req, res) => {
  await userService.removeManaged(req.params.id);

  return ApiResponse.OK(res, { message: messageUser.USER_DELETED });
};

// ===== PROFILE =====
const profile = (req, res) => {
  const user = req.user.toObject();
  delete user.password;
  delete user.salt;

  return ApiResponse.OK(res, user);
};

const profileUpdate = async (req, res) => {
  await userService.ensureContactAvailable(req.validatedBody, req.user.id);

  try {
    const updated = _.merge(req.user, req.validatedBody);
    if (req.validatedBody.display_name) {
      updated.display_name = req.validatedBody.display_name;
    } else if (req.validatedBody.full_name) {
      updated.display_name = req.validatedBody.full_name;
    } else if (req.validatedBody.first_name || req.validatedBody.last_name) {
      updated.display_name =
        `${updated.last_name || ""} ${updated.first_name || ""}`.trim();
    }

    const result = await userService.save(updated);
    return ApiResponse.OK(res, result);
  } catch (err) {
    ApiResponse.InternalServerError(res, err);
  }
};

const changePassword = async (req, res) => {
  const { old_password, new_password } = req.validatedBody;
  await userService.changePassword(req.user.id, old_password, new_password);

  return ApiResponse.OK(res, { message: messageUser.PASSWORD_CHANGED });
};

export default {
  initAdminUser,
  login,
  verifyToken,
  create,
  update,
  getById,
  remove,
  list,
  profile,
  profileUpdate,
  changePassword,
};
