import _ from "lodash";

import { QUOTE_BUDGETS, QUOTE_TIMELINES } from "../configs/enum.js";
import { logError } from "../configs/logger.js";
import { mailTransporter } from "../configs/mail.config.js";
import { Quote } from "../models/quote.model.js";

const buildQuoteHtml = (quote) => `
  <h2>New Automation Quote Request</h2>
  <p><b>Company:</b> ${_.escape(quote.companyName)}</p>
  <p><b>Contact:</b> ${_.escape(quote.contactPerson)}</p>
  <p><b>Email:</b> ${_.escape(quote.email)}</p>
  <p><b>Budget:</b> ${QUOTE_BUDGETS[quote.budget]}</p>
  <p><b>Timeline:</b> ${QUOTE_TIMELINES[quote.timeline]}</p>
  <p><b>Description:</b></p>
  <p style="white-space:pre-line">${_.escape(quote.description)}</p>
`;

const sendQuoteEmail = (quote) =>
  mailTransporter.sendMail({
    from: `"N8N System" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_RECEIVER,
    replyTo: quote.email,
    subject: "New Custom Workflow Request",
    html: buildQuoteHtml(quote),
  });

export const createQuote = async (data) => {
  const quote = await Quote.create(data);

  // The quote is already saved, so a mail failure must not fail the request.
  sendQuoteEmail(data).catch(logError);

  return quote;
};
