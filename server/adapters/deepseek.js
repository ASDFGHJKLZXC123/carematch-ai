import { openAiJsonSchema } from "../schema.js";
import { buildUserPrompt, parseJsonPayload, postJson, SYSTEM_PROMPT } from "./common.js";

const TOOL_NAME = "return_symptom_summary";

export async function deepSeekSymptomSummary({
  symptomText,
  patientContext,
  apiKey,
  model,
  timeoutMs,
}) {
  const baseURL = process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com";
  const response = await postJson(`${baseURL}/chat/completions`, {
    providerName: "DeepSeek",
    timeoutMs,
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
    body: {
      model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt({ symptomText, patientContext }) },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: TOOL_NAME,
            description: "Return the structured CareMatch symptom summary.",
            parameters: openAiJsonSchema,
            strict: true,
          },
        },
      ],
      tool_choice: {
        type: "function",
        function: { name: TOOL_NAME },
      },
      stream: false,
    },
  });

  const toolCall = response?.choices?.[0]?.message?.tool_calls?.find(
    (call) => call.function?.name === TOOL_NAME
  );

  if (toolCall?.function?.arguments) {
    return parseJsonPayload(toolCall.function.arguments, "DeepSeek");
  }

  return parseJsonPayload(response?.choices?.[0]?.message?.content, "DeepSeek");
}
