const validate = (source, target) => (schema) => (req, res, next) => {
  const result = schema.safeParse(req[source]);

  if (!result.success) {
    const firstError = result.error.issues?.[0]?.message || "Invalid request";
    return res.status(400).json({
      success: false,
      message: firstError,
    });
  }

  req[target] = result.data;
  next();
};

export const validateRequest = validate("body", "validatedBody");
export const validateQuery = validate("query", "validatedQuery");
