import { logError } from "../configs/logger.js";
import { QUOTE_MESSAGES } from "../configs/messages.js";
import { createQuote as createQuoteService } from "../service/quote.service.js";

export const createQuote = async (req, res) => {
  try {
    const newQuote = await createQuoteService(req.validatedBody);

    return res.json({
      success: true,
      message: QUOTE_MESSAGES.CREATE_SUCCESS,
      data: newQuote,
    });
  } catch (error) {
    logError(error);
    return res.status(500).json({
      success: false,
      message: QUOTE_MESSAGES.PROCESS_FAILED,
    });
  }
};
