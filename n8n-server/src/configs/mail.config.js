import nodemailer from "nodemailer";

import { CONSTANTS } from "./constants.js";

export const mailTransporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: CONSTANTS.EMAIL_USER,
    pass: CONSTANTS.EMAIL_PASS,
  },
});
