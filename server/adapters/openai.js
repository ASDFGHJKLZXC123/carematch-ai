import OpenAI from "openai";
import { openAiJsonSchema } from "../schema.js";
import { buildUserPrompt, parseJsonPayload, SYSTEM_PROMPT } from "./common.js";

const clients = new Map();

function getClient({ providerName, apiKey, baseURL, timeoutMs }) {
  const cacheKey = `${providerName}:${baseURL || "openai"}:${apiKey.slice(-6)}`;
  if (!clients.has(cacheKey)) {
    clients.set(
      cacheKey,
      new OpenAI({
        apiKey,
        baseURL,
        timeout: timeoutMs,
      })
    );
  }

  return clients.get(cacheKey);
}

export async function responsesSymptomSummary({
  symptomText,
  patientContext,
  apiKey,
  model,
  timeoutMs,
  providerName = "OpenAI",
  baseURL,
  store = false,
}) {
  const response = await getClient({ providerName, apiKey, baseURL, timeoutMs }).responses.create(
    {
      model,
      input: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: buildUserPrompt({ symptomText, patientContext }),
        },
      ],
      store,
      text: {
        format: {
          type: "json_schema",
          name: "symptom_summary",
          strict: true,
          schema: openAiJsonSchema,
        },
      },
    },
    { timeout: timeoutMs, maxRetries: 1 }
  );

  return parseJsonPayload(response.output_text, providerName);
}

export async function openAiSymptomSummary({ symptomText, patientContext }) {
  return responsesSymptomSummary({
    symptomText,
    patientContext,
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    timeoutMs: Number(process.env.OPENAI_TIMEOUT_MS || 12000),
    providerName: "OpenAI",
  });
}
