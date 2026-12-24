import { z } from "zod";

import { objectIdField } from "./base.request.js";

export const createOrderRequest = z.object({ articleId: objectIdField("Article ID") });
