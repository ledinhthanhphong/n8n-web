import { AppError } from "../utils/app-error.js";

const validate = (source, target) => (schema) => (req, _res, next) => {
  const result = schema.safeParse(req[source] ?? {});
  if (!result.success) throw AppError.badRequest(result.error.issues[0].message);

  req[target] = result.data;
  next();
};

export const validateRequest = validate("body", "validatedBody");
export const validateQuery = validate("query", "validatedQuery");
