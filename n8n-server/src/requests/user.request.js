import { z } from "zod";

import { USER_STATUS } from "../configs/enum.js";
import { messageInvalid, messageRequired, messageUser } from "../configs/messages.js";
import { emailField, paginationFields, requiredText, searchField } from "./base.request.js";

const MIN_PASSWORD_LENGTH = 8;

const status = z.enum(Object.values(USER_STATUS), messageInvalid("Status"));

export const userLoginRequest = z.object({
  email: emailField,
  password: z.string().min(1, messageRequired("Password")),
});

export const userCreateRequest = z.object({
  full_name: requiredText("Full name"),
  email: emailField,
  password: requiredText("Password"),
  phone: z.string().trim().optional(),
  profile_image: z.string().trim().optional(),
});

export const userUpdateRequest = z
  .object({
    display_name: requiredText("Display name"),
    email: emailField,
    phone: requiredText("Phone"),
    status,
  })
  .partial();

export const userListRequest = z.object({
  ...paginationFields,
  search: searchField,
  status: status.optional(),
});

export const userUpdateProfileRequest = z.object({
  full_name: z.string().trim().optional(),
  display_name: z.string().trim().optional(),
  email: emailField,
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