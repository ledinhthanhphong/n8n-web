import z from "zod";
import { USER_STATUS } from "../configs/enum.js";
import { messageInvalid, messageRequired, messageUser } from "../configs/messages.js";

const MAX_PAGE_SIZE = 100;
const MIN_PASSWORD_LENGTH = 8;

const status = z.enum(Object.values(USER_STATUS), messageInvalid("Status"));

export const userLoginRequest = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export const userCreateRequest = z.object({
  full_name: z.string().trim().nonempty("Full name is required"),
  email: z.string().email("Invalid email").nonempty("Email is required"),
  password: z.string().trim().nonempty("Password is required"),
  phone: z.string().trim().optional(),
  profile_image: z.string().trim().optional(),
});

export const userUpdateRequest = z
  .object({
    display_name: z.string().trim().min(1, messageRequired("Display name")),
    email: z.string().trim().email(messageInvalid("Email")),
    phone: z.string().trim().min(1, messageRequired("Phone")),
    status,
  })
  .partial();

export const userListRequest = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(10),
  search: z.string().trim().max(100).optional(),
  status: status.optional(),
});

export const userUpdateProfileRequest = z.object({
  full_name: z.string().trim().optional(),
  display_name: z.string().trim().optional(),
  email: z.string().email().nonempty(),
  phone: z.string().trim().optional(),
  profile_image: z.string().trim().optional(),
  avatar: z.string().trim().optional(),
  first_name: z.string().trim().optional(),
  last_name: z.string().trim().optional(),
});

export const userChangePassRequest = z
  .object({
    old_password: z.string().min(1, messageRequired("Current password")),
    new_password: z
      .string()
      .min(MIN_PASSWORD_LENGTH, `Password must be at least ${MIN_PASSWORD_LENGTH} characters`),
    new_password_repeat: z.string(),
  })
  .refine((data) => data.new_password === data.new_password_repeat, {
    message: messageUser.PASSWORD_CONFIRM_NOT_MATCH,
    path: ["new_password_repeat"],
  });