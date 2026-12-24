import { logger } from "../configs/logger.js";
import { Quote } from "../models/quote.model.js";
import { mailService } from "./mail.service.js";

export const quoteService = {
  async create(payload) {
    const quote = await Quote.create(payload);

    // The quote is already saved, so a mail failure must not fail the request.
    mailService.sendQuote(payload).catch((error) => logger.error("Quote email failed:", error));

    return quote;
  },
};
