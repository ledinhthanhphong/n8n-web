import OpenAI from "openai";

import { CONSTANTS } from "./constants.js";

export const openai = new OpenAI({ apiKey: CONSTANTS.OPENAI_API_KEY });
