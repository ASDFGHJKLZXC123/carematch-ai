import { openAiJsonSchema } from "../schema.js";
import { buildUserPrompt, parseJsonPayload, postJson, SYSTEM_PROMPT } from "./common.js";

const geminiSchema = stripAdditionalProperties(openAiJsonSchema);

export async function geminiSymptomSummary({
  symptomText,
  patientContext,
  apiKey,
  model,
  timeoutMs,
}) {
  const baseURL = process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta";
  const response = await postJson(`${baseURL}/models/${model}:generateContent`, {
    providerName: "Gemini",
    timeoutMs,
    headers: {
      "x-goog-api-key": apiKey,
    },
    body: {
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents: [
        {
          role: "user",
          parts: [{ text: buildUserPrompt({ symptomText, patientContext }) }],
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: geminiSchema,
      },
    },
  });

  const text = response?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text)
    .filter(Boolean)
    .join("");

  return parseJsonPayload(text, "Gemini");
}

function stripAdditionalProperties(schema) {
  if (Array.isArray(schema)) {
    return schema.map(stripAdditionalProperties);
  }

  if (!schema || typeof schema !== "object") {
    return schema;
  }

  return Object.fromEntries(
    Object.entries(schema)
      .filter(([key]) => key !== "additionalProperties")
      .map(([key, value]) => [key, stripAdditionalProperties(value)])
  );
}
