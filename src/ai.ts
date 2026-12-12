import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.AI_API_KEY,
  baseURL: process.env.AI_BASE_URL,
});

const MODELS = {
  cheap: process.env.AI_MODEL_CHEAP!,
  strong: process.env.AI_MODEL_STRONG!,
};

type AskOptions = {
  system?: string;
  tier?: "cheap" | "strong";
  maxTokens?: number;
};

export async function ask(prompt: string, opts: AskOptions = {}) {
  const { system = "You are a helpful assistant.", tier = "cheap", maxTokens = 2000 } = opts;

  const res = await client.chat.completions.create({
    model: MODELS[tier],
    max_tokens: maxTokens,
    messages: [
      { role: "system", content: system },
      { role: "user", content: prompt },
    ],
  });

  const u = res.usage;
  if (u) console.log(`[ai] ${MODELS[tier]} in:${u.prompt_tokens} out:${u.completion_tokens}`);

  return res.choices[0]?.message?.content ?? "";
}