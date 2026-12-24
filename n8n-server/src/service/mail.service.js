import _ from "lodash";

import { CONSTANTS } from "../configs/constants.js";
import { QUOTE_BUDGETS, QUOTE_TIMELINES } from "../configs/enum.js";
import { mailTransporter } from "../configs/mail.config.js";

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

const buildSubscribeHtml = (email) => `
  <div style="font-family:Arial;padding:20px">
    <h2>New Subscriber</h2>
    <p><strong>Email:</strong> ${_.escape(email)}</p>
    <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
  </div>
`;

const sendToTeam = (senderName, message) =>
  mailTransporter.sendMail({
    from: `"${senderName}" <${CONSTANTS.EMAIL_USER}>`,
    to: CONSTANTS.EMAIL_RECEIVER,
    ...message,
  });

export const mailService = {
  sendQuote: (quote) =>
    sendToTeam("N8N System", {
      replyTo: quote.email,
      subject: "New Custom Workflow Request",
      html: buildQuoteHtml(quote),
    }),

  sendSubscriber: (email) =>
    sendToTeam("N8N Hub Subscribe", {
      subject: "New subscriber from N8N Hub",
      html: buildSubscribeHtml(email),
    }),
};
