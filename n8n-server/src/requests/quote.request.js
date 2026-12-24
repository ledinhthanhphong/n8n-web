import { z } from "zod";

import { QUOTE_BUDGETS, QUOTE_TIMELINES } from "../configs/enum.js";
import { messageInvalid } from "../configs/messages.js";
import { emailField, requiredText } from "./base.request.js";

export const quoteRequest = z.object({
  companyName: requiredText("Company name"),
  contactPerson: requiredText("Contact person"),
  email: emailField,
  budget: z.enum(Object.keys(QUOTE_BUDGETS), messageInvalid("Budget")),
  timeline: z.enum(Object.keys(QUOTE_TIMELINES), messageInvalid("Timeline")),
  description: z.string().trim().min(20, "Please provide more details"),
});
