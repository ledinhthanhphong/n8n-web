import { z } from "zod";

import { emailField } from "./base.request.js";

export const subscribeRequest = z.object({ email: emailField });
