import { z } from "zod";

import { QUOTE_BUDGETS, QUOTE_TIMELINES } from "../configs/enum.js";

export const quoteRequest = z.object({
  companyName: z.string().trim().min(1, "Company name is required"),
  contactPerson: z.string().trim().min(1, "Contact person is required"),
  email: z.string().trim().pipe(z.email("Email is invalid")),
  budget: z.enum(Object.keys(QUOTE_BUDGETS), "Budget is invalid"),
  timeline: z.enum(Object.keys(QUOTE_TIMELINES), "Timeline is invalid"),
  description: z.string().trim().min(20, "Please provide more details"),
});
