import * as Yup from "yup";

import { ARTICLE_MAX_INTEGRATIONS, BADGE_OPTIONS, STATUS } from "../configs/constants";
import LANGUAGE from "../utils/language.util";

const requiredText = (label) => Yup.string().trim().required(LANGUAGE.FIELD_REQUIRED(label));

// An empty optional number counts as 0.
const optionalNumber = (label) =>
  Yup.number()
    .transform((value, original) => (original === "" ? 0 : value))
    .typeError(`${label} must be a number`)
    .min(0, `${label} cannot be negative`);

// A new file is needed only when none is saved yet.
const requiredFile = (urlField, label) =>
  Yup.mixed().when(urlField, {
    is: (url) => !url,
    then: (schema) => schema.required(LANGUAGE.FIELD_REQUIRED(label)),
    otherwise: (schema) => schema.nullable(),
  });

export const articleValidationSchema = Yup.object({
  title: requiredText("Title"),
  slug: requiredText("Slug"),
  description: requiredText("Description"),
  price: Yup.number()
    .typeError("Price must be a number")
    .required(LANGUAGE.FIELD_REQUIRED("Price"))
    .min(1, "Price must be at least $1"),
  discount: optionalNumber("Discount").max(100, "Discount cannot exceed 100%"),
  node_count: optionalNumber("Node count").integer("Node count must be a whole number"),
  category: Yup.string().trim(),
  integrations: Yup.array()
    .of(Yup.string().trim())
    .max(ARTICLE_MAX_INTEGRATIONS, `Maximum ${ARTICLE_MAX_INTEGRATIONS} integrations allowed`),
  requirements: Yup.string().trim().max(2000, "Requirements must not exceed 2000 characters"),
  badge: Yup.string().oneOf(
    BADGE_OPTIONS.map((option) => option.value),
    LANGUAGE.FIELD_INVALID("Badge"),
  ),
  status: Yup.string().oneOf(Object.values(STATUS), LANGUAGE.FIELD_INVALID("Status")),
  featured: Yup.boolean(),
  image_file: requiredFile("image", "Cover image"),
  workflow_file: requiredFile("workflow", "Workflow file"),
});
