import OpenAI from "openai";

import { requireEnv } from "@/lib/env";

export function getOpenAIClient() {
  return new OpenAI({ apiKey: requireEnv("OPENAI_API_KEY") });
}

