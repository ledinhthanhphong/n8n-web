import { CONSTANTS } from "../configs/constants.js";
import { USER_ROLE, USER_SEARCH_FIELDS, USER_STATUS } from "../configs/enum.js";
import { logger } from "../configs/logger.js";
import { messageUser } from "../configs/messages.js";
import { User } from "../models/user.model.js";
import { AppError } from "../utils/app-error.js";
import { generateRandomSalt, hashPassword, verifyPassword } from "../utils/hash.util.js";
import { jwtEncode } from "../utils/jwt.util.js";
import { applySearch, buildPagination } from "../utils/query.util.js";

// Admin accounts are never listed, edited or deleted through user management.
const MANAGED_USERS = { role: { $ne: USER_ROLE.ADMIN } };

// Accounts created before the status field existed count as active.
const STATUS_FILTERS = {
  [USER_STATUS.ACTIVE]: { status: { $ne: USER_STATUS.INACTIVE } },
  [USER_STATUS.INACTIVE]: { status: USER_STATUS.INACTIVE },
};

// Phones often capitalise the first letter of an email.
const IGNORE_CASE = { locale: "en", strength: 2 };

const ensureFound = (user) => {
  if (!user) throw AppError.notFound(messageUser.USER_DOES_NOT_EXIST);
  return user;
};

const ensureContactAvailable = async ({ email, phone }, excludedId) => {
  const contacts = [email && { email }, phone && { phone }].filter(Boolean);
  if (!contacts.length) return;

  const existing = await User.findOne({
    $or: contacts,
    ...(excludedId && { _id: { $ne: excludedId } }),
  })
    .collation(IGNORE_CASE)
    .select("email");
  if (!existing) return;

  throw AppError.conflict(
    existing.email.toLowerCase() === email?.toLowerCase()
      ? messageUser.USER_EXISTED_WITH_EMAIL
      : messageUser.USER_EXISTED_WITH_PHONE,
  );
};

// An exact match wins, in case older accounts differ only in case.
const findLoginAccount = async (email) => {
  const find = () => User.findOne({ email }).select("+password +salt");

  return (await find()) ?? find().collation(IGNORE_CASE);
};

const createCredentials = async (password) => {
  const salt = generateRandomSalt();
  return { salt, password: await hashPassword(password, salt) };
};

const createAccessToken = ({ id, email, role }) =>
  jwtEncode({ sub: id, email, role }, CONSTANTS.JWT_SECRET_KEY, CONSTANTS.JWT_EXPIRES_SIGNIN);

const resolveDisplayName = (user, { display_name, full_name, first_name, last_name }) => {
  if (display_name || full_name) return display_name || full_name;
  if (first_name || last_name) return `${user.last_name || ""} ${user.first_name || ""}`.trim();
  return user.display_name;
};

export const userService = {
  /* Auth */
  async findById(id) {
    return User.findById(id);
  },

  async login(email, password) {
    const account = await findLoginAccount(email);

    // The same answer for both cases does not reveal which emails are registered.
    if (!account || !(await verifyPassword(password, account.password, account.salt))) {
      throw AppError.badRequest(messageUser.USER_LOGIN_FAILED);
    }
    if (account.status === USER_STATUS.INACTIVE) {
      throw AppError.forbidden(messageUser.USER_INACTIVE);
    }

    // Read again so that the password and salt are left out.
    return { user: await User.findById(account.id), access_token: createAccessToken(account) };
  },

  async register({ full_name, password, ...data }) {
    await ensureContactAvailable(data);

    const user = await User.create({
      ...data,
      ...(await createCredentials(password)),
      display_name: full_name,
      role: USER_ROLE.USER,
    });

    // Read again so that the password and salt are left out.
    return User.findById(user.id);
  },

  async ensureAdminExists() {
    if (await User.exists({ role: USER_ROLE.ADMIN })) return;
    if (!CONSTANTS.ADMIN_PASSWORD) {
      throw new Error("ADMIN_PASSWORD is required to create the first admin account");
    }

    await User.create({
      ...(await createCredentials(CONSTANTS.ADMIN_PASSWORD)),
      email: CONSTANTS.ADMIN_EMAIL,
      first_name: "System",
      last_name: "Administrator",
      display_name: "System Administrator",
      role: USER_ROLE.ADMIN,
    });
    logger.warn("Default admin account created. Change its password after the first login.");
  },

  /* Profile */
  async updateProfile(user, data) {
    await ensureContactAvailable(data, user.id);

    user.set(data);
    user.display_name = resolveDisplayName(user, data);

    return user.save();
  },

  async changePassword(id, oldPassword, newPassword) {
    const user = ensureFound(await User.findById(id).select("+password +salt"));

    if (!(await verifyPassword(oldPassword, user.password, user.salt))) {
      throw AppError.badRequest(messageUser.PASSWORD_OLD_INCORRECT);
    }

    user.set(await createCredentials(newPassword));
    await user.save();
  },

  /* User management */
  async list({ page, limit, search, status }) {
    const filter = applySearch(MANAGED_USERS, search, USER_SEARCH_FIELDS);

    const [items, all, inactive] = await Promise.all([
      User.find({ ...filter, ...STATUS_FILTERS[status] })
        .sort({ created_at: -1, _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      User.countDocuments(filter),
      User.countDocuments({ ...filter, ...STATUS_FILTERS[USER_STATUS.INACTIVE] }),
    ]);

    const counts = { all, active: all - inactive, inactive };

    return { items, counts, pagination: buildPagination(page, limit, counts[status ?? "all"]) };
  },

  async getManaged(id) {
    return ensureFound(await User.findOne({ _id: id, ...MANAGED_USERS }));
  },

  async updateManaged(id, data) {
    await ensureContactAvailable(data, id);

    const user = await User.findOneAndUpdate({ _id: id, ...MANAGED_USERS }, data, {
      returnDocument: "after",
      runValidators: true,
    });

    return ensureFound(user);
  },

  async removeManaged(id) {
    return ensureFound(await User.findOneAndDelete({ _id: id, ...MANAGED_USERS }));
  },
};
