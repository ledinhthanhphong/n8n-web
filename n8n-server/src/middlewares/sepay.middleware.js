import { createHmac, timingSafeEqual } from "node:crypto";

import { CONSTANTS } from "../configs/constants.js";
import { messageGeneral } from "../configs/messages.js";
import { AppError } from "../utils/app-error.js";

const MAX_AGE_SECONDS = 300;

const isValidSignature = ({ headers, rawBody }) => {
  const secret = CONSTANTS.SEPAY_WEBHOOK_SECRET;
  const signature = headers["x-sepay-signature"];
  const timestamp = headers["x-sepay-timestamp"];
  if (!secret || !signature || !timestamp || !rawBody) return false;

  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (!(age <= MAX_AGE_SECONDS)) return false;

  const hash = createHmac("sha256", secret).update(`${timestamp}.`).update(rawBody).digest("hex");
  const expected = Buffer.from(`sha256=${hash}`);
  const received = Buffer.from(signature);

  return expected.length === received.length && timingSafeEqual(expected, received);
};

export const sepaySignatureRequired = (req, _res, next) => {
  if (!isValidSignature(req)) throw AppError.unauthorized(messageGeneral.INVALID_SIGNATURE);
  next();
};
