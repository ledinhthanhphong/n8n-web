import { isValidObjectId } from "mongoose";
import { z } from "zod";

import { messageInvalid, messageRequired } from "../configs/messages.js";

export const objectIdSchema =
  z.object({
    params: z.object({
      id: z.string().refine(isValidObjectId, { message: messageInvalid("ID") }),
    }),
  });

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const isHttpUrl = (value) => /^https?:\/\//i.test(value) && URL.canParse(value);

export const requiredText = (label) =>
  z.string({ error: messageRequired(label) }).trim().min(1, messageRequired(label));

export const optionalUrl = (label) =>
  z
    .string()
    .trim()
    .refine((value) => !value || isHttpUrl(value), messageInvalid(label))
    .optional();

// multipart/form-data sends every field as a string.
export const parseJson = (value) => {
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};
