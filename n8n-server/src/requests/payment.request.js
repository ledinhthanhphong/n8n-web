import { z } from "zod";

export const sepayWebhookRequest = z.object({
  id: z.number().int(),
  transferType: z.enum(["in", "out"]),
  transferAmount: z.number(),
  content: z.string().nullish(),
});
