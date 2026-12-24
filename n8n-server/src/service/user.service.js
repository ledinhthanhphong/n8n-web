import { USER_ROLE, USER_SEARCH_FIELDS, USER_STATUS } from "../configs/enum.js";
import { messageUser } from "../configs/messages.js";
import { User } from "../models/user.model.js";
import { AppError } from "../utils/app-error.js";
import { generateRandomSalt, hashPassword, verifyPassword } from "../utils/hash.util.js";
import { applySearch } from "../utils/query.util.js";

// Admin accounts are never listed, edited or deleted through user management.
const MANAGED_USERS = { role: { $ne: USER_ROLE.ADMIN } };

// Accounts created before the status field existed count as active.
const STATUS_FILTERS = {
  [USER_STATUS.ACTIVE]: { status: { $ne: USER_STATUS.INACTIVE } },
  [USER_STATUS.INACTIVE]: { status: USER_STATUS.INACTIVE },
};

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
  }).select("email");
  if (!existing) return;

  throw AppError.conflict(
    existing.email === email
      ? messageUser.USER_EXISTED_WITH_EMAIL
      : messageUser.USER_EXISTED_WITH_PHONE,
  );
};

const save = async (user) => {
  await user.save();
  return user;
};

const findByEmailForAuth = async (email) => {
  return await User.findOne({ email }).select("+password +salt");
};

const findByIdForAuth = async (id) => {
  return await User.findById(id);
};

const create = async (data) => {
  await ensureContactAvailable(data);

  const user = await User.create(data);

  // Read again so that the password and salt are left out.
  return User.findById(user._id);
};

const findOne = async (query) => {
  const user = await User.findOne(query);
  return user;
};

const list = async ({ page, limit, search, status }) => {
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
  const total = counts[status ?? "all"];

  return {
    items,
    counts,
    pagination: { page, limit, total, total_pages: Math.ceil(total / limit) },
  };
};

const getManaged = async (id) => {
  return ensureFound(await User.findOne({ _id: id, ...MANAGED_USERS }));
};

const updateManaged = async (id, data) => {
  await ensureContactAvailable(data, id);

  const user = await User.findOneAndUpdate({ _id: id, ...MANAGED_USERS }, data, {
    returnDocument: "after",
    runValidators: true,
  });

  return ensureFound(user);
};

const removeManaged = async (id) => {
  return ensureFound(await User.findOneAndDelete({ _id: id, ...MANAGED_USERS }));
};

const changePassword = async (id, oldPassword, newPassword) => {
  const user = ensureFound(await User.findById(id).select("+password +salt"));

  if (!(await verifyPassword(oldPassword, user.password, user.salt))) {
    throw AppError.badRequest(messageUser.PASSWORD_OLD_INCORRECT);
  }

  user.salt = generateRandomSalt();
  user.password = await hashPassword(newPassword, user.salt);
  await user.save();
};

export default {
  ensureContactAvailable,
  changePassword,
  save,
  create,
  findOne,
  list,
  getManaged,
  updateManaged,
  removeManaged,
  findByEmailForAuth,
  findByIdForAuth,
};
