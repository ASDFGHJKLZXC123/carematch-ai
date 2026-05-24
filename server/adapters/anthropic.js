import { openAiJsonSchema } from "../schema.js";
import { buildUserPrompt, parseJsonPayload, postJson, SYSTEM_PROMPT } from "./common.js";

export async function anthropicSymptomSummary({
  symptomText,
  patientContext,
  apiKey,
  model,
  timeoutMs,
}) {
  const response = await postJson(
    `${process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com"}/v1/messages`,
    {
      providerName: "Anthropic",
      timeoutMs,
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": process.env.ANTHROPIC_VERSION || "2023-06-01",
      },
      body: {
        model,
        max_tokens: 1400,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: "user",
            content: buildUserPrompt({ symptomText, patientContext }),
          },
        ],
        output_config: {
          format: {
            type: "json_schema",
            schema: openAiJsonSchema,
          },
        },
      },
    }
  );

  const textBlock = response?.content?.find((block) => block.type === "text");
  return parseJsonPayload(textBlock?.text, "Anthropic");
}
