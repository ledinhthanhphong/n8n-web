import { CONSTANTS } from "../configs/constants.js";
import { USER_ROLE, USER_STATUS } from "../configs/enum.js";
import { messageGeneral } from "../configs/messages.js";
import { userService } from "../service/user.service.js";
import { AppError } from "../utils/app-error.js";
import { jwtDecode } from "../utils/jwt.util.js";

const BEARER_PREFIX = "Bearer ";

// Resolves to null when the token is missing, invalid or belongs to an inactive user.
const getRequestUser = async ({ headers: { authorization } }) => {
  if (!authorization?.startsWith(BEARER_PREFIX)) return null;

  const payload = jwtDecode(authorization.slice(BEARER_PREFIX.length), CONSTANTS.JWT_SECRET_KEY);
  if (!payload?.sub) return null;

  const user = await userService.findById(payload.sub);
  return user?.status === USER_STATUS.INACTIVE ? null : user;
};

const tokenRequired = (requiredRole) => async (req, _res, next) => {
  const user = await getRequestUser(req);

  if (!user) throw AppError.unauthorized(messageGeneral.UNAUTHORIZED);
  if (requiredRole && user.role !== requiredRole) {
    throw AppError.forbidden(messageGeneral.ACCESS_DENIED);
  }

  req.user = user;
  next();
};

export const allTokenRequired = tokenRequired();
export const adminTokenRequired = tokenRequired(USER_ROLE.ADMIN);

export const optionalAuth = async (req, _res, next) => {
  req.user = await getRequestUser(req);
  next();
};
